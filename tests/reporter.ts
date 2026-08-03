import type { FullConfig,FullResult,Reporter,Suite,TestCase,TestResult} from '@playwright/test/reporter';
//onbegin , ontestbrgin , ontestend , onend 

class Myreport implements Reporter{

    onBegin(config: FullConfig, suite: Suite): void {
        console.log(`starting the run with ${suite.allTests().length} tests`);
    }

    onTestBegin(test: TestCase, result: TestResult): void {
        console.log(`starting test ${test.title}`);
    }

    onTestEnd(test: TestCase, result: TestResult): void {
        console.log(`Finished test ${test.title} : ${result.status}`);
    }


    onEnd(result: FullResult){
        console.log(`Finsihed run : ${result.status}`);
        
    }

}


export default Myreport