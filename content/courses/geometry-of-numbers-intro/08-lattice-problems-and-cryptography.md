---
title: 격자의 계산 문제와 암호
summary: 가장 짧은 벡터와 가장 가까운 벡터를 찾는 문제를 정하고 뒤의 것이 NP 완전임을 증명한다. 연립 합동식이 정하는 격자로 해시 함수와 암호를 만들어 바르게 풀린다는 것을 확인하고, 배낭 암호의 바탕이 되는 문제에 LLL 축소를 써 본다.
concepts:
  - shortest-and-closest-vector-problems
  - closest-vector-problem-is-np-complete
  - lattices-from-linear-congruences
  - short-integer-solutions-and-hashing
  - knapsack-cryptosystem-and-lll
  - learning-with-errors-encryption
---

앞 단원에서는 꽤 짧은 벡터와 꽤 가까운 격자점을 찾는 방법을 배웠습니다. 이 단원은 정확한 답을 찾는 일이 얼마나 어려운지를 묻고, 그 어려움을 쓰려는 암호가 어떻게 돌아가는지를 봅니다.

먼저 [[shortest-and-closest-vector-problems|두 문제]]를 정확히 적습니다. 문제의 어려움을 말하려면 입력을 단어로 적는 법까지 정해야 합니다. 그런 다음 [[closest-vector-problem-is-np-complete|가장 가까운 벡터 문제가 NP 완전]]임을 증명합니다. 부분집합의 합 문제를 격자로 옮기는 짧은 환원이 중심이고, 답의 자릿수를 어림하는 데에는 앞 단원의 하다마르 부등식을 씁니다. 가장 짧은 벡터 문제에 대해서는 NP 에 속한다는 것까지만 보입니다.

암호에 쓰는 격자는 대개 [[lattices-from-linear-congruences|연립 합동식]]으로 줍니다. 행렬 하나가 서로 쌍대인 두 격자를 정합니다. 한쪽의 짧은 벡터는 [[short-integer-solutions-and-hashing|해시 함수의 충돌]]이고, 다른 쪽의 격자점에서 조금 벗어난 점은 [[learning-with-errors-encryption|오차를 섞은 암호]]의 공개 열쇠입니다.

그 사이에 [[knapsack-cryptosystem-and-lll|배낭 암호]]를 봅니다. 부분집합의 합 문제가 NP 완전이라는 데 기대려 한 암호인데, 수가 아주 크면 거의 모든 경우에 LLL 축소 기저가 부분집합의 합 문제의 답을 줍니다. 가장 나쁜 경우에 어렵다는 것과 대부분의 경우에 어렵다는 것이 다르다는 예입니다.

이 단원에서 암호에 대해 증명하는 것은 바르게 풀린다는 것뿐입니다. 어떤 암호가 안전하다는 말은 하지 않습니다.
