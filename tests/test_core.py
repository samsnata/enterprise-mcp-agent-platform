import unittest
from src.core import Principal,ToolRequest,Mode,authorize
class Tests(unittest.TestCase):
    def setUp(self):
        self.user=Principal("u","tenant-a",frozenset({"crm.update"}))
    def test_cross_tenant_fails(self):
        self.assertFalse(authorize(self.user,ToolRequest("tenant-b","crm.update",Mode.READ)).allowed)
    def test_write_requires_approval(self):
        req=ToolRequest("tenant-a","crm.update",Mode.WRITE,"key-1")
        self.assertFalse(authorize(self.user,req).allowed)
        self.assertTrue(authorize(self.user,req,approved=True).allowed)
if __name__=="__main__": unittest.main()
