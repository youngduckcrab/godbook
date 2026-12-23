---
title: 원분체
summary: 1 의 n제곱근을 붙인 체에서 정수환과 소수의 분해를 구합니다. n 이 소수의 거듭제곱일 때의 정수환을 정하고, 소수 q 의 분해가 q 를 n 으로 나눈 나머지로 정해진다는 것을 프로베니우스 원소로 증명합니다. 원분체 안의 이차 수체를 찾아 이차 상호법칙의 다른 증명을 얻고, 작은 n 에서 분해의 표를 만듭니다.
concepts:
  - discriminant-of-cyclotomic-integers
  - ring-of-integers-of-cyclotomic-field
  - splitting-of-primes-in-cyclotomic-fields
  - quadratic-subfield-of-cyclotomic-field
  - reciprocity-by-frobenius
  - splitting-in-cyclotomic-fields-examples
---

원분체는 체론 2 강의에서 정다각형의 작도를 다룰 때 만난 체입니다. 그때는 체와 그 자기동형만 보았습니다. 이 단원은 그 안의 정수, 곧 [[ring-of-integers-of-a-number-field|정수환]]을 봅니다. 원분체는 차수가 아무리 커도 $1$의 거듭제곱근 하나의 거듭제곱으로 원소를 모두 적을 수 있어서, 이차 수체보다 차수가 큰 수체 가운데 손으로 계산해 보기 좋은 예입니다.

먼저 할 일은 거듭제곱 $1, \omega, \omega^2, \dots$로 된 기저의 판별식을 구하는 것입니다. [[discriminant-of-cyclotomic-integers|원분다항식의 도함수와 판별식]]은 $X^n - 1$을 미분해서 이 판별식이 $n$의 거듭제곱을 나눈다는 것을 얻습니다. $n$을 나누지 않는 소수가 원분체에서 분기하지 않는다는 것이 바로 따라 나옵니다. $n$이 소수의 거듭제곱이면 값과 부호까지 정해집니다. 앞에서 증명한 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]과 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]가 여기서 함께 쓰입니다.

판별식은 정수환을 찾는 데에도 쓰입니다. [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]에서 $n$은 소수 $p$의 거듭제곱입니다. 판별식의 소인수가 $p$뿐이므로 $p$만 조사하면 되고, 그 일을 하는 원소가 $1 - \omega$입니다. 이 원소의 노름은 $p$이고, 이 원소가 생성하는 소 아이디얼을 $\varphi(n)$제곱하면 $p$가 생성하는 아이디얼이 됩니다. 증명을 읽을 때는 $\omega$의 거듭제곱을 $1 - \omega$의 거듭제곱으로 바꾸어 적는 까닭을 살펴보세요. 이 정리에서는 정수환과 $p$의 분해, $\omega$의 거듭제곱의 차가 $1 - \omega$와 어떤 관계인지가 한꺼번에 나옵니다.

여기까지는 $n$을 나누는 소수가 주인공이었습니다. [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]는 나머지 소수를 다룹니다. $1$의 $n$제곱근을 $q$제곱하는 자기동형이 바로 $q$의 [[frobenius-element|프로베니우스 원소]]이므로, 소수 $q$가 몇 개의 소 아이디얼로 분해되는지는 $q$를 $n$으로 나눈 나머지의 위수로 정해집니다. 정수환을 모르는 $n$에서도 성립하고, $n$을 나누는 소수의 분기 지수와 잔류 차수도 두 원분체의 어림을 모아 얻습니다.

다음 두 항목은 소수 $p$번째 원분체에서 이차 상호법칙을 다시 만납니다. [[quadratic-subfield-of-cyclotomic-field|p 번째 원분체 안의 이차 수체]]는 하나뿐이고, 그것이 $\sqrt{p}$를 붙인 체인지 $\sqrt{-p}$를 붙인 체인지는 $p$를 $4$로 나눈 나머지로 정해집니다. [[reciprocity-by-frobenius|프로베니우스로 보는 이차 상호법칙]]은 소수 $q$의 프로베니우스 원소가 이 제곱근의 부호를 바꾸는지를 두 가지로 읽습니다. 한쪽은 법 $p$의 물음이고 다른 쪽은 법 $q$의 물음입니다. [[quadratic-reciprocity|이차 상호법칙]]은 정수론 2 강의에서 유한체의 가우스 합으로 이미 증명했습니다. 두 증명을 나란히 놓고, 두 소수가 어디에서 자리를 바꾸는지 견주어 보세요.

마지막 [[splitting-in-cyclotomic-fields-examples|원분체의 분해의 예]]는 $n = 5, 7, 8, 11, 12$에서 분해의 표를 만듭니다. 노름이 작은 소 아이디얼을 빠짐없이 찾는 계산과, 유리수 위에서는 기약인데 어떤 소수를 법으로도 기약이 아닌 사차식이 나옵니다.
