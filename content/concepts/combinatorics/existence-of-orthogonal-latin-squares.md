---
title: 보스–슈리칸데–파커의 정리
title_en: The Bose–Shrikhande–Parker Theorem
aliases: [직교하는 라틴 방진의 존재, 오일러의 추측의 반증, Bose-Shrikhande-Parker theorem, existence of orthogonal Latin squares, disproof of Euler's conjecture]
kind: theorem
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 위수가 2도 6도 아니면 직교하는 라틴 방진 두 개가 있다. 특히 4로 나눈 나머지가 2인 위수 가운데 10 이상인 모든 위수에 직교하는 두 방진이 있어서, 그런 위수에는 없으리라던 오일러의 추측이 틀렸다.
requires: [prime-number, even-and-odd, divisibility, well-ordering-principle, orthogonal-latin-squares, bound-on-orthogonal-latin-squares, latin-squares-from-finite-fields, macneish-theorem, orthogonal-latin-squares-of-order-ten-and-fourteen, wilson-type-construction]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Lemma 17.2 pp.180–181, Theorem 17.2 (Bose, Shrikhande and Parker) 와 증명 p.181; 17.3절, Remark 17.2 p.178"
    checked: original
    note: "출처의 정리는 위수 2, 6, 10, 14 를 뺀 모든 위수에 직교하는 두 방진이 있다는 것이고, 10 과 14 는 컴퓨터로 만들었다고 적는다. 출처는 4 로 나눈 나머지가 1 인 위수의 서로 직교하는 세 방진과 11, 3, 7 을 더하는 분해를 쓴다. 이 항목은 2 로도 3 으로도 나누어떨어지지 않는 m 으로 n = 3m + u 를 쓰고, n = 30 에서만 m = 9 를 쓴다. 22 = 3·7 + 1 과 26 = 3·7 + 5 는 출처의 분해와 같고, 38 은 출처가 7·5 + 3 으로, 이 항목이 3·11 + 5 로 나눈다. Remark 17.2 는 2 와 6 이 아닌 모든 위수에 직교하는 두 방진이 있다고 적는다. (1)이다."
  - ref: ward-thirty-six-officers
    loc: "Introduction p.1"
    checked: original
    note: "오일러의 추측과 그 뒤의 경과를 적은 문단이다. 역사와 맥락 절의 근거이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Definition 4.3.8 뒤의 문단 p.79"
    checked: original
    note: "위수 2 와 6 을 뺀 모든 위수에 직교하는 두 방진이 있다는 것이 1959년에 밝혀졌다고 적는다. (1)이고 증명은 적지 않는다. 오일러의 추측은 위수 6 에 대해서만 적는다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Theorem A.0.1 뒤의 문단 p.A-8, N(n) 의 목록 p.A-9"
    checked: original
    note: "오일러가 4m + 2 꼴의 모든 위수에서 직교하는 두 방진이 없다고 추측했고, 보스와 슈리칸데가 위수 22 에서, 이어 파커와 함께 10 이상인 모든 위수에서 추측이 거짓임을 보였다고 적는다. (2)이다. 목록에는 n 이 1, 2, 6 이 아니면 N(n) > 1 이라는 것이 있다. (1)이다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
"위수 $n$인 직교하는 라틴 방진 두 개가 있다"는 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 뜻이다.

1. (존재) $n$이 자연수이고 $n \ne 2$, $n \ne 6$이면 위수 $n$인 직교하는 라틴 방진 두 개가 있다.
2. (오일러의 추측) $k \ge 2$인 모든 정수 $k$에 대하여 위수 $4k + 2$인 직교하는 라틴 방진 두 개가 있다.
:::

:::english
The phrase "there are two orthogonal Latin squares of order $n$" is as in the entry on orthogonal Latin squares and orthogonal arrays.

1. (Existence) If $n$ is a positive integer with $n \ne 2$ and $n \ne 6$, there are two orthogonal Latin squares of order $n$.
2. (Euler's conjecture) For every integer $k \ge 2$ there are two orthogonal Latin squares of order $4k + 2$.
:::

## 직관

홀수이거나 $4$의 배수인 위수는 유한체와 곱으로 끝났습니다. 남은 위수는 $2, 6, 10, 14, 18, \dots$입니다. 이 수들은 $2$를 꼭 하나만 인수로 가져서, 곱으로 만들려면 위수 $2$의 쌍이 필요한데 그것이 없습니다.

그래서 곱에 조금 더하는 방법을 씁니다. $n = 3m + u$로 쓰되, $m$은 방진이 넉넉한 위수, $u$는 쌍이 있는 작은 위수로 고릅니다. $m$이 $2$로도 $3$으로도 나누어떨어지지 않으면 방진이 네 개 있습니다. $n$이 짝수이고 $m$이 홀수이면 $u = n - 3m$은 저절로 홀수라 쌍이 있습니다. 남는 것은 $m$이 너무 작지도 크지도 않게 고르는 일이고, $n$이 조금만 커도 고를 자리가 넉넉합니다.

## 증명

:::idea
$n = 4k + 2$, $n \ge 18$이면 $n = 3m + u$, $1 \le u \le m$이고 $m$이 $2$와 $3$으로 나누어떨어지지 않게 쓴다. 이어진 네 정수 가운데에는 언제나 그런 $m$이 있다.
:::

:::hint
$1 \le n - 3m \le m$을 $m$의 범위로 바꾸어 적어 보라.
:::

:::hint
$n \ge 46$이면 $\frac{n + 2}{4}$부터 이어진 네 정수가 모두 그 범위에 든다.
:::

:::proof
**(1)의 증명.** $n$이 홀수이거나 $4 \mid n$이면 [[macneish-theorem|맥니시의 정리]]의 (4)이다. 그렇지 않으면 $n$은 짝수이고 $4$의 배수가 아니므로 $n = 4k + 2$인 정수 $k \ge 0$이 있다. $n \ne 2$이고 $n \ne 6$이므로 $k \ge 2$, 곧 $n \ge 10$이다. $n = 10$과 $n = 14$는 [[orthogonal-latin-squares-of-order-ten-and-fourteen|위수 10과 14의 직교하는 라틴 방진]]의 (2)와 (3)이다. 이제 $n \ge 18$이라 하자.

*쓸 만한 $m$.* 자연수 $m$이 $2 \nmid m$, $3 \nmid m$이고 $1 \le n - 3m \le m$이라 하고 $u = n - 3m$으로 두자. 맥니시의 정리의 (5)에 의해 위수 $m$인 서로 직교하는 라틴 방진 네 개가 있으므로 세 개도 있다. $n$은 짝수이고 $3m$은 홀수이므로 $u$는 홀수이고, 맥니시의 정리의 (4)에 의해 위수 $u$인 직교하는 라틴 방진 두 개가 있다. $1 \le u \le m$이므로 [[wilson-type-construction|위수 3m + u의 직교하는 라틴 방진]]에 의해 위수 $n = 3m + u$인 직교하는 라틴 방진 두 개가 있다. 그러므로 그런 $m$을 찾으면 된다.

*$n \ge 46$일 때.* $c = k + 1$로 두면 $n = 4c - 2$이고 $c \ge 12$이다. $m$이 $c \le m \le c + 3$인 정수이면
$$
\begin{aligned}
m - (n - 3m) &= 4m - n \\
&\ge 4c - (4c - 2) = 2, \\
n - 3m &\ge 4c - 2 - 3(c + 3) \\
&= c - 11 \ge 1
\end{aligned}
$$
이므로 $1 \le n - 3m \le m$이다. 이어진 네 정수 $c, c + 1, c + 2, c + 3$ 가운데 $2$로도 $3$으로도 나누어떨어지지 않는 것이 있다. 실제로 $c$를 $6$으로 나눈 나머지가 $0$이면 $c + 1$, $1$이면 $c$, $2$이면 $c + 3$, $3$이면 $c + 2$, $4$이면 $c + 1$, $5$이면 $c$를 $6$으로 나눈 나머지가 $1$이거나 $5$이다. 그런 정수는 $6a + 1 = 2 \cdot 3a + 1 = 3 \cdot 2a + 1$이거나 $6a + 5 = 2(3a + 2) + 1 = 3(2a + 1) + 2$의 꼴이므로 $2$로도 $3$으로도 나누어떨어지지 않는다. 이것을 $m$으로 잡는다.

*$18 \le n \le 42$일 때.* $n = 4k + 2$의 꼴인 것은 $18, 22, 26, 30, 34, 38, 42$이다. $n = 30$이 아니면 다음 $m$이 위의 조건을 만족한다.
$$
\begin{aligned}
18 &= 3 \cdot 5 + 3, & 22 &= 3 \cdot 7 + 1, \\
26 &= 3 \cdot 7 + 5, & 34 &= 3 \cdot 11 + 1, \\
38 &= 3 \cdot 11 + 5, & 42 &= 3 \cdot 11 + 9
\end{aligned}
$$
$n = 30$이면 $30 = 3 \cdot 9 + 3$으로 쓴다. $9 = 3^2$이므로 [[latin-squares-from-finite-fields|유한체에서 얻는 직교하는 라틴 방진]]의 (2)에 의해 위수 $9$인 서로 직교하는 라틴 방진 세 개가 있고, 같은 항목의 (3)에 의해 위수 $3$인 두 개가 있다. $1 \le 3 \le 9$이므로 위수 3m + u의 직교하는 라틴 방진에 의해 위수 $30$인 두 개가 있다.

**(2)의 증명.** $k \ge 2$이면 $4k + 2 \ge 10$이므로 $4k + 2$는 $2$도 $6$도 아니다. (1)을 쓴다.
:::

## 예시와 반례

:::example[위수 50]
$50 = 4 \cdot 12 + 2$이므로 $k = 12$이고 $c = 13$입니다. 이어진 네 정수는 $13, 14, 15, 16$이고, $13$은 $2$로도 $3$으로도 나누어떨어지지 않습니다. $m = 13$으로 잡으면 $u = 50 - 39 = 11$이고 $1 \le 11 \le 13$입니다. 위수 $13$에는 서로 직교하는 라틴 방진이 $12$개, 위수 $11$에는 $10$개가 있으므로 위수 $50$인 두 개를 얻습니다.
:::

:::counterexample[빠진 위수 2]
위수 $2$인 직교하는 라틴 방진 두 개는 없습니다([[bound-on-orthogonal-latin-squares|서로 직교하는 라틴 방진의 개수의 상한]]의 (3)). 그래서 (1)의 $n \ne 2$는 뺄 수 없습니다. 위의 증명을 $n = 2$에 쓰려고 하면 $2 = 3m + u$이고 $m \ge 1$, $u \ge 1$인 $m$, $u$가 없어서 시작되지 않습니다.
:::

## 역사와 맥락

Ward 의 논문은 오일러가 1782년에 서른여섯 장교 문제를 발표하면서, 계급과 연대의 수를 $4$로 나눈 나머지가 $2$이면 모두 불가능하리라고 추측했다고 적습니다. 같은 논문에 따르면 파커가 1959년에 $10$을 포함한 무한히 많은 수에서 배열이 있음을 보였고, 1960년에 파커, 보스, 슈리칸데가 $2$와 $6$을 뺀 모든 수에서 배열이 있음을 증명했습니다.

## 확인 질문

:::check[$n = 46$에서 증명의 방법은 어떤 $m$과 $u$를 줄까요?]
$46 = 4 \cdot 11 + 2$이므로 $c = 12$이고 네 정수는 $12, 13, 14, 15$입니다. 그 가운데 $2$로도 $3$으로도 나누어떨어지지 않는 것은 $13$이고 $u = 46 - 39 = 7$입니다. $1 \le 7 \le 13$입니다.
:::

:::check[$n = 30$에서 $2$로도 $3$으로도 나누어떨어지지 않는 $m$을 쓰지 못하는 까닭은 무엇일까요?]
$1 \le 30 - 3m \le m$이면 $4m \ge 30$이고 $3m \le 29$이므로 $m$은 $8$이나 $9$입니다. $8$은 $2$로, $9$는 $3$으로 나누어떨어집니다. 그래도 $9$는 소수의 거듭제곱이라 방진이 여덟 개 있어서 그대로 쓸 수 있습니다.
:::
