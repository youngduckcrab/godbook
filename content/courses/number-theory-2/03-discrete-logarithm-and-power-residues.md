---
title: 이산로그와 거듭제곱 잉여
summary: 일차 합동식의 해를 세고, 지수가 φ(n)과 서로소일 때 법 n의 k제곱근이 하나뿐임을 보인 뒤, 원시근 g가 있는 법에서 이산로그를 순환군의 동형의 역으로 정의하고, 그것으로 xᵏ ≡ a (mod n)이 풀릴 조건과 해의 개수를 구한다.
concepts:
  - linear-congruence-solution-count
  - unique-kth-roots-modulo-n
  - discrete-logarithm
  - power-residue-criterion
  - discrete-logarithm-examples
---

이 단원은 1단원 "법 n에서의 위수와 원시근"과 2단원 "원시근이 있는 법"을 먼저 읽는다고 가정합니다. 원시근 $g$가 있는 법 $n$에서는 법 $n$과 서로소인 모든 수가 $g$의 거듭제곱과 합동이었습니다. 이 단원은 그 지수를 읽어 내는 이산로그를 정의하고, 거듭제곱이 들어간 합동식 $x^k \equiv a \pmod n$을 지수에 대한 일차 합동식으로 바꾸어 풉니다.

그 준비로 [[linear-congruence-solution-count|일차 합동식의 해의 개수]]를 먼저 둡니다. 정수론 입문의 [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]은 $ax \equiv b \pmod n$에 해가 있을 조건을 다루고 해가 몇 개인지는 주장하지 않았습니다. 이 항목은 $d = \gcd(a, n)$이 $b$를 나눌 때 해가 $0$ 이상 $n - 1$ 이하에 정확히 $d$개라는 것을 셉니다. [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]은 $k$가 $\varphi(n)$과 서로소이면 $k$제곱을 되돌리는 지수 $k'$이 있어 법 $n$과 서로소인 수마다 $k$제곱근이 법 $n$으로 하나뿐임을 보입니다. 출처는 이것을 RSA 암호의 복호화로 설명합니다. 이 항목은 원시근을 쓰지 않고 위수가 $\varphi(n)$을 나눈다는 것으로 증명하므로, 원시근이 없는 법에서도 성립합니다.

[[discrete-logarithm|이산로그]]는 원시근 $g$가 있을 때 $U(n)$이 $[g]$가 생성하는 순환군이라는 것에서 시작합니다. 추상대수의 순환군의 분류가 주는 동형 $\mathbb{Z}_{\varphi(n)} \to U(n)$의 역을 $\log_g$로 두므로, 값은 정수가 아니라 법 $\varphi(n)$의 동치류이고 곱셈이 덧셈으로 옮겨집니다. 그 값과 $0$ 이상 $\varphi(n) - 1$ 이하의 대표 정수의 관계를 진술에 둡니다.

[[power-residue-criterion|거듭제곱 잉여 판정법]]은 $x = g^y$로 써서 $x^k \equiv a$를 $ky \equiv t \pmod{\varphi(n)}$으로 바꾸고, 앞의 일차 합동식의 해의 개수로 판정과 해의 개수를 함께 얻습니다. 판정은 $d = \gcd(k, \varphi(n))$, $\varphi(n) = dm$일 때 $a^m \equiv 1 \pmod n$이라는, 이산로그를 몰라도 확인할 수 있는 꼴로도 적습니다. 원시근이 없는 법에서는 이 판정이 맞지 않을 수 있습니다. [[discrete-logarithm-examples|이산로그의 예]]는 법 $11$과 법 $26$에서 이산로그의 표를 만들고 그것으로 거듭제곱 합동식을 풉니다.
