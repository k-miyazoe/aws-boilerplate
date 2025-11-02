import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { S3BucketStack } from './s3bucket';

export class BoilerplateStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    new S3BucketStack(this, 'S3BucketStack');
  }
}
