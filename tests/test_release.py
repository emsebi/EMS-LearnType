"""Release acceptance checks using a temporary SQLite database, no live data."""
import os
import tempfile
import unittest

temp = tempfile.TemporaryDirectory()
os.environ["EMS_DATA_DIR"] = temp.name
from app import app, db, TOTAL

class ReleaseTest(unittest.TestCase):
    def test_release(self):
        admin=app.test_client()
        self.assertEqual(admin.get('/api/setup').json['state'],'new')
        self.assertEqual(admin.post('/api/setup',json=dict(username='root-admin',name='Test Admin',password='test-admin-pass')).status_code,200)
        self.assertEqual(admin.post('/api/setup',json=dict(username='extra',name='Extra',password='test-extra-pass')).status_code,409)
        self.assertEqual(admin.post('/api/admin/users',json=dict(action='create',role='admin',username='second',name='Second Admin',password='test-second-pass')).status_code,200)
        second=app.test_client()
        self.assertEqual(second.post('/api/auth',json=dict(username='second',password='test-second-pass')).status_code,200)
        self.assertEqual(second.get('/api/admin/users').status_code,200)
        self.assertEqual(admin.post('/api/admin/readings',json=dict(action='create',lang='fa',title='نمونه',body='این یک متن آموزشی برای تمرین تایپ فارسی است.')).status_code,200)
        learner=app.test_client()
        self.assertEqual(learner.post('/api/auth',json=dict(register=True,role='admin',username='learner',name='Test Learner',password='test-learner-pass')).status_code,200)
        self.assertEqual(learner.get('/api/me').json['user']['role'],'user')
        self.assertEqual(learner.get('/api/admin/users').status_code,403)
        self.assertEqual(learner.post('/api/admin/readings',json=dict(action='delete',id=1)).status_code,403)
        self.assertEqual(len(learner.get('/api/readings').json['readings']),1)
        def result(lang,mode,wpm=30,accuracy=98):
            return learner.post('/api/progress',json=dict(lang=lang,lesson=mode,wpm=wpm,accuracy=accuracy,errors=2,seconds=50))
        self.assertEqual(result('fa','exam').status_code,409)
        self.assertFalse(result('fa',0,3,100).json['passed'])
        self.assertFalse(result('fa',0,30,80).json['passed'])
        self.assertEqual(learner.get('/api/me').json['summary']['fa']['completed'],0)
        self.assertTrue(result('fa',0,10,95).json['passed'])
        for lang,total in TOTAL.items():
            for i in range(total):
                self.assertTrue(result(lang,i).json['passed'])
            self.assertFalse(result(lang,'exam',24,100).json['passed'])
            self.assertFalse(result(lang,'exam',30,94).json['passed'])
            self.assertTrue(result(lang,'exam',30,98).json['passed'])
            cert=learner.get('/api/me').json['summary'][lang]['certificate']
            self.assertEqual(cert['name'],'Test Learner')
            self.assertEqual(cert['wpm'],30)
            self.assertTrue(result(lang,'exam',35,100).json['passed'])
            self.assertEqual(learner.get('/api/me').json['summary'][lang]['certificate']['code'],cert['code'])
        users=admin.get('/api/admin/users').json['users']
        u=next(x for x in users if x['username']=='learner')
        self.assertEqual(u['summary']['fa']['completed'],16)
        self.assertGreater(u['summary']['fa']['attempts'],16)
        uid=u['id']
        self.assertEqual(admin.post('/api/admin/users',json=dict(action='password',id=uid,password='changed-test-pass')).status_code,200)
        self.assertEqual(learner.get('/api/me').status_code,401)
        self.assertEqual(learner.post('/api/auth',json=dict(username='learner',password='changed-test-pass')).status_code,200)
        self.assertEqual(learner.get('/api/me').json['summary']['en']['completed'],14)
        self.assertEqual(admin.post('/api/admin/users',json=dict(action='disable',id=uid)).status_code,200)
        self.assertEqual(learner.get('/api/me').status_code,401)
        self.assertEqual(admin.post('/api/admin/users',json=dict(action='enable',id=uid)).status_code,200)
        self.assertEqual(admin.post('/api/admin/users',json=dict(action='delete',id=uid)).status_code,200)
        with db() as c:
            for table in ('progress','attempts','certificates'):
                self.assertEqual(c.execute('SELECT count(*) FROM '+table+' WHERE uid=?',(uid,)).fetchone()[0],0)
        self.assertEqual(admin.post('/api/admin/readings',json=dict(action='update',id=1,lang='en',title='Edited',body='A meaningful educational typing passage.')).status_code,200)
        self.assertEqual(admin.get('/api/readings').json['readings'][0]['title'],'Edited')
        self.assertEqual(admin.post('/api/admin/readings',json=dict(action='delete',id=1)).status_code,200)
        self.assertEqual(admin.get('/api/readings').json['readings'],[])
        own=admin.get('/api/me').json['user']['id']
        self.assertEqual(admin.post('/api/admin/users',json=dict(action='delete',id=own)).status_code,403)
        self.assertEqual(admin.post('/api/admin/profile',json=dict(username='updated-admin',name='Updated',current_password='test-admin-pass',new_password='updated-admin-pass')).status_code,200)
        self.assertEqual(admin.get('/api/me').json['user']['username'],'updated-admin')
        # All existing data is still available after account changes.
        self.assertEqual(admin.get('/api/admin/users').status_code,200)

if __name__=='__main__':
    unittest.main()
