#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { BoilerplateStack } from '../lib/boilerplate-stack';

const app = new cdk.App();
new BoilerplateStack(app, 'BoilerplateStack', {
  env: { account: '211125646845', region: 'ap-northeast-1' },
});