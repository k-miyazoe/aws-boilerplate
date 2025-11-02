import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

export class S3BucketStack extends cdk.Stack {
    constructor(scope: Construct, id: string,) {
        super(scope, id);
        // S3 Bucket creation logic goes here
        // const bucket = new cdk.aws_s3.Bucket(this, 'bucket', {
        //     bucketName: 'bucket',
        //     versioned: true,
        //     removalPolicy: cdk.RemovalPolicy.DESTROY, // NOT recommended for production code
        //     autoDeleteObjects: true, // NOT recommended for production code
        // });
    }
}
