---
title: 다양체와 단위분할
summary: 둘레의 공간 없이 차트만으로 매끄러운 다양체를 정의하고, 차트에서 다양체를 만드는 두 가지 방법으로 그라스만 다양체와 몫다양체를 얻는다. 국소 유한한 덮개와 단위분할을 만들어 국소적인 것을 이어 붙이는 도구로 삼는다.
concepts: [abstract-smooth-manifold, manifold-from-charts, smooth-map-between-abstract-manifolds, real-projective-space-and-grassmannian, quotient-by-a-free-action, compact-exhaustion-of-a-manifold, smooth-partition-of-unity-on-a-manifold]
---

평면의 직선 전체나 $\mathbb{R}^n$의 부분공간 전체는 저절로 어떤 $\mathbb{R}^N$ 안에 놓여 있지 않습니다. 그래도 직선 하나를 숫자 몇 개로 적을 수는 있습니다. [[abstract-smooth-manifold|매끄러운 다양체]]는 이 숫자로 적는 방법, 곧 차트를 정의의 출발점으로 삼습니다. 차트끼리 매끄럽게 맞고, 공간이 하우스도르프이고, 번호를 붙인 차트로 덮인다는 것이 조건의 전부입니다. [[manifold-from-charts|차트로 다양체 만들기]]는 위상조차 주어지지 않은 집합에서 시작할 때 무엇을 확인하면 되는지 정리합니다.

[[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]은 차트로 읽어 정의합니다. 차트를 바꾸어도 뜻이 같다는 것을 한 번 확인해 두면 그 뒤로는 편한 차트를 골라 쓰면 됩니다. 한 점의 둘레에서만 $1$인 범프 함수도 여기서 만듭니다.

이어서 새 다양체를 두 가지 방법으로 만듭니다. [[real-projective-space-and-grassmannian|실사영공간과 그라스만 다양체]]는 부분공간을 행렬로 적어 차트를 얻습니다. [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]는 이미 있는 다양체에서 군이 옮기는 점들을 하나로 봅니다. 원환면, 클라인 병, 렌즈공간이 이렇게 나오고, 실사영공간은 두 방법으로 모두 얻을 수 있으며 두 구조는 같습니다.

마지막 두 항목은 차트마다 만든 것을 전체로 모으는 도구입니다. [[compact-exhaustion-of-a-manifold|콤팩트 소진과 국소 유한 덮개]]는 다양체를 안쪽부터 한 겹씩 넓혀 가며 덮습니다. 거기서 얻은 덮개 위에 범프 함수를 놓아 합이 $1$이 되게 나눈 것이 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]입니다. 번호를 붙인 차트로 덮인다는 처음의 조건이 여기서 쓰입니다.
