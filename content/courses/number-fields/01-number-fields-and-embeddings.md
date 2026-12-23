---
title: 수체와 매장, 노름과 대각합
summary: 수체를 복소수체의 부분체 가운데 유리수체의 유한 확대인 것으로 정의하고, 차수만큼 있는 매장, 곱셈 사상으로 정한 노름과 대각합, 원소의 열의 판별식, 정수환과 그 가역원을 차례로 세웁니다. 이차 수체에서 켤레 하나로 하던 일을 차수가 큰 수체로 옮기는 단원입니다.
concepts:
  - number-field
  - embeddings-of-a-number-field
  - multiplication-on-a-simple-extension
  - norm-and-trace-in-a-number-field
  - discriminant-of-a-basis
  - ring-of-integers-of-a-number-field
  - units-of-a-number-field
---

이차 수체 강의에서는 유리수에 제곱근 하나를 붙인 체를 다루었습니다. 이 단원은 붙이는 수가 아무 대수적인 수여도 되게 합니다. [[number-field|수체]]는 $\mathbb{C}$의 부분체 가운데 유리수를 옮긴 체 $\iota(\mathbb{Q})$의 유한 확대인 것입니다. 원시원 정리 덕분에 수체는 언제나 대수적 정수 하나를 붙여 얻을 수 있고, 그 차수가 앞으로 나올 모든 셈의 기준이 됩니다.

이차 수체에서 가장 많이 쓴 도구는 켤레였습니다. 차수가 $n$인 수체에서는 켤레의 구실을 [[embeddings-of-a-number-field|수체의 매장]] $n$개가 맡습니다. 매장은 원시원을 그 최소다항식의 근 하나로 보내는 준동형이고, 값이 원래의 체 밖으로 나갈 수도 있습니다. 그래서 켤레라는 말 대신 매장의 값이라고 부릅니다.

노름과 대각합은 원소를 곱하는 선형사상의 행렬식과 대각합으로 정합니다. [[multiplication-on-a-simple-extension|단순 확대의 곱셈 사상과 근]]은 이 두 수가 근에서의 값의 곱과 합이라는 것을 아무 체 위에서 보이고, [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]은 그것을 매장의 값의 곱과 합으로 읽습니다. 행렬식으로 보면 유리수라는 것이 바로 보이고, 매장의 곱으로 보면 대수적 정수의 노름이 정수라는 것이 보입니다. 이어서 대각합으로 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]]을 만듭니다. 판별식은 원소 $n$개가 기저인지를 알려 주는 유리수입니다.

끝으로 수체 안의 정수를 정합니다. [[ring-of-integers-of-a-number-field|수체의 정수환]]은 수체의 원소 가운데 대수적 정수인 것 전체이고, 유리수 가운데서는 정수만 품습니다. [[units-of-a-number-field|수체의 정수환의 가역원]]은 노름이 $1$이거나 $-1$인 원소입니다. 이차 수체의 노름, 대각합, 정수환, 가역원은 모두 이 단원의 것과 같으며, 항목마다 그 사실을 증명해 두었습니다.
