---
title: 브루크–라이저–촐라 정리가 막는 매개변수
title_en: Parameters Excluded by the Bruck–Ryser–Chowla Theorem
aliases: [브루크–라이저–촐라 정리의 예, 없는 대칭 설계, examples for the Bruck-Ryser-Chowla theorem, nonexistent symmetric designs]
kind: proposition
field: combinatorics
msc: ["05B05", "11D09"]
level: undergrad
summary: 이차 방정식에 0이 아닌 정수해가 없음을 소수 하나로 확인하는 방법을 증명하고, 그것으로 있을 수 없는 대칭 설계의 매개변수를 표로 든다. v가 짝수인 경우에는 끝없이 많은 매개변수가 막힌다. 정리가 막지 않는 매개변수도 함께 본다.
proof: full
requires: [even-and-odd, prime-number, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor, bezout-identity, euclids-lemma, irrationality-of-square-root-of-nonsquare, block-design, symmetric-design, block-design-examples, bruck-ryser-chowla-theorem]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.2절, Theorem 33, Remark 34, p.19. 4.1절 끝, p.18"
    checked: original
    note: "Remark 34 는 방정식의 해를 직접 찾는 것보다 힐베르트 기호를 계산하는 쪽이 쉽다고 적는다. (1)은 한 소수에서 해가 없음을 힐베르트 기호 없이 보이는 방법이다. p.18 은 막히는 사영평면의 위수로 6, 14, 21, 22, 30 을 든다. (4)의 (43, 7, 1)이 위수 6, 둘째 확인 질문이 위수 14 인 경우이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.3절, Theorem 18.2 뒤의 말과 Remark 18.3, p.197"
    checked: original
    note: "이 정리가 산술 조건은 만족하지만 없는 설계의 매개변수를 끝없이 준다고 증명 없이 적는다. (3)이 그런 매개변수의 한 가지이다. Remark 18.3 은 위수 14 인 사영평면이 이 정리로 막힌다고 적고, 둘째 확인 질문이 그 경우이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.2절 The Bruck-Ryser-Chowla Theorem, Example 2.2.1 과 그 뒤의 목록, p.41"
    checked: original
    note: "위수 6 인 사영평면이 없다는 것을 6 이 두 제곱수의 합이 아니라는 것으로 보인다. (4)의 (43, 7, 1)과 같은 매개변수이고, 이 항목은 (1)의 방법에서 p = 3 을 쓴다. 뒤의 목록에 위수 14 도 있고, 둘째 확인 질문이 그 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
대칭 $2$-$(v, k, \lambda)$ 설계는 [[symmetric-design|대칭 설계]]의 것이고 $n = k - \lambda$이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 것이고, $\equiv$는 [[congruence-modulo-n|합동]]이다. 다음이 성립한다.

1. (해가 없음을 확인하는 방법) $a$, $b$가 정수이고 $p$가 [[prime-number|소수]]이며 $p \mid a$, $p^2 \nmid a$라 하자. $c^2 \equiv b \pmod p$인 정수 $c$가 없으면, $z^2 = ax^2 + by^2$인 정수 $x$, $y$, $z$는 $x = y = z = 0$뿐이다.
2. ($v$가 짝수) 다음 $(v, k, \lambda)$에 대하여 $\lambda(v - 1) = k(k - 1)$이지만 대칭 $2$-$(v, k, \lambda)$ 설계는 없다.
   $$
   \begin{array}{c|c|c}
   (v, k, \lambda) & k(k - 1) & n \\ \hline
   (22, 7, 2) & 42 & 5 \\
   (34, 12, 4) & 132 & 8 \\
   (46, 10, 2) & 90 & 8 \\
   (106, 15, 2) & 210 & 13
   \end{array}
   $$
3. (끝없이 많다) $m$이 홀수인 자연수이고 $v = 8m^2 + 10m + 4$, $k = 4m + 3$이면, $2(v - 1) = k(k - 1)$이지만 대칭 $2$-$(v, k, 2)$ 설계는 없다.
4. ($v$가 홀수) 다음 $(v, k, \lambda)$에 대하여 $\lambda(v - 1) = k(k - 1)$이지만 대칭 $2$-$(v, k, \lambda)$ 설계는 없다. 표의 둘째 칸은 [[bruck-ryser-chowla-theorem|브루크–라이저–촐라 정리]]의 (2)의 방정식의 오른쪽이고, $p$는 (1)을 쓰는 소수이다.
   $$
   \begin{array}{c|c|c}
   (v, k, \lambda) & z^2 & p \\ \hline
   (29, 8, 2) & 6x^2 + 2y^2 & 3 \\
   (43, 7, 1) & 6x^2 - y^2 & 3 \\
   (53, 13, 3) & 10x^2 + 3y^2 & 5 \\
   (67, 12, 2) & 10x^2 - 2y^2 & 5
   \end{array}
   $$
5. (막히지 않는 매개변수) $(v, k, \lambda)$가 $(16, 6, 2)$, $(7, 4, 2)$, $(11, 5, 2)$, $(25, 9, 3)$, $(111, 11, 1)$ 가운데 하나이면 $\lambda(v - 1) = k(k - 1)$이고, 브루크–라이저–촐라 정리의 (1), (2)의 결론에 있는 조건이 성립한다. $(16, 6, 2)$에서는 $n = 4 = 2^2$이고, 나머지 넷에서는 (2)의 방정식의 오른쪽이 다음과 같다.
   $$
   \begin{array}{c|c}
   (v, k, \lambda) & z^2 \\ \hline
   (7, 4, 2) & 2x^2 - 2y^2 \\
   (11, 5, 2) & 3x^2 - 2y^2 \\
   (25, 9, 3) & 6x^2 + 3y^2 \\
   (111, 11, 1) & 10x^2 - y^2
   \end{array}
   $$
   해 $(x, y, z)$는 위에서부터 차례로 $(1, 1, 0)$, $(1, 1, 1)$, $(1, 1, 3)$, $(1, 1, 3)$이다. 이것은 정리가 이 매개변수를 막지 않는다는 뜻일 뿐이고, 설계가 있다는 뜻이 아니다.
:::

:::english
Here $n = k - \lambda$. The following hold.

1. (How to verify that there is no solution) Let $a$, $b$ be integers and $p$ a prime with $p \mid a$ and $p^2 \nmid a$. If there is no integer $c$ with $c^2 \equiv b \pmod p$, then the only integers $x$, $y$, $z$ with $z^2 = ax^2 + by^2$ are $x = y = z = 0$.
2. ($v$ even) For the triples $(v, k, \lambda)$ equal to $(22, 7, 2)$, $(34, 12, 4)$, $(46, 10, 2)$, $(106, 15, 2)$ we have $\lambda(v - 1) = k(k - 1)$, but there is no symmetric $2$-$(v, k, \lambda)$ design.
3. (Endlessly many) If $m$ is an odd natural number, $v = 8m^2 + 10m + 4$ and $k = 4m + 3$, then $2(v - 1) = k(k - 1)$, but there is no symmetric $2$-$(v, k, 2)$ design.
4. ($v$ odd) For the triples $(v, k, \lambda)$ equal to $(29, 8, 2)$, $(43, 7, 1)$, $(53, 13, 3)$, $(67, 12, 2)$ we have $\lambda(v - 1) = k(k - 1)$, but there is no symmetric $2$-$(v, k, \lambda)$ design. The second column of the table gives the right-hand side of the equation in (2) of the Bruck–Ryser–Chowla theorem, and $p$ is the prime to which (1) is applied.
5. (Parameters that are not excluded) If $(v, k, \lambda)$ is one of $(16, 6, 2)$, $(7, 4, 2)$, $(11, 5, 2)$, $(25, 9, 3)$, $(111, 11, 1)$, then $\lambda(v - 1) = k(k - 1)$ and the condition in the conclusion of (1) or (2) of the Bruck–Ryser–Chowla theorem holds. For $(16, 6, 2)$ we have $n = 4 = 2^2$, and for the other four the right-hand side of the equation in (2) is as in the table, with solutions $(x, y, z)$ equal, from top to bottom, to $(1, 1, 0)$, $(1, 1, 1)$, $(1, 1, 3)$, $(1, 1, 3)$. This only means that the theorem does not exclude these parameters. It does not mean that a design exists.
:::

## 직관

건물의 도면을 심사하는 사람은 도면에 적힌 수만 보고도 지을 수 없는 건물을 걸러 낼 때가 있습니다. 걸러지지 않았다고 해서 건물이 이미 서 있는 것은 아닙니다. 브루크–라이저–촐라 정리가 하는 일이 이런 심사입니다. (2)–(4)는 걸러진 도면이고 (5)는 걸러지지 않은 도면입니다.

(2)–(4)의 매개변수는 앞 단계의 심사를 모두 지났습니다. $\lambda(v - 1) = k(k - 1)$이므로 $r = k$, $b = v$로 두면 개수의 등식이 맞고 피셔 부등식에도 어긋나지 않습니다. 막는 것은 제곱에 관한 조건뿐입니다.

(1)은 나머지만 보고 방정식의 해가 없음을 아는 방법입니다. $z^2 = 6x^2 + 2y^2$을 $3$으로 나눈 나머지로 읽으면 $z^2 \equiv 2y^2$입니다. $2$는 $3$으로 나눈 나머지로 볼 때 제곱이 아니므로 $y$와 $z$가 모두 $3$의 배수여야 합니다. 그러면 $x$도 $3$의 배수가 되고, 셋을 $3$으로 나눈 더 작은 해가 생깁니다. $0$이 아닌 정수를 $3$으로 끝없이 나눌 수는 없습니다.

## 증명

:::idea
(1)은 $0$이 아닌 해 가운데 가장 작은 것을 잡아 $x$, $y$, $z$가 모두 $p$의 배수임을 보인다. 나머지는 브루크–라이저–촐라 정리의 조건을 수로 확인하는 것이다.
:::

:::hint
$p$가 $y$를 나누지 않으면 $yy' \equiv 1 \pmod p$인 정수 $y'$이 있습니다. $z^2 \equiv by^2$의 양쪽에 $y'^2$을 곱해 보세요.
:::

:::hint
(3)에서는 $n = 4m + 1$입니다. 홀수의 제곱을 $8$로 나눈 나머지는 얼마입니까?
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓰고, 합동식의 계산은 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 것이다.

**(1)의 증명.** $(0, 0, 0)$이 아닌 해가 있다고 하자. 정렬 원리에 의해 그런 해 가운데 $|x| + |y| + |z|$가 가장 작은 것 $(x, y, z)$가 있다. $p \mid a$이므로 $z^2 \equiv by^2 \pmod p$이다.

$p \nmid y$라고 하자. $p$가 소수이므로 $y$와 $p$의 [[greatest-common-divisor|최대공약수]]는 $1$이고, [[bezout-identity|베주 항등식]]에 의해 $yy' \equiv 1 \pmod p$인 정수 $y'$이 있다. 그러면 $(zy')^2 \equiv b(yy')^2 \equiv b \pmod p$가 되어 가정에 어긋난다. 따라서 $p \mid y$이고, $p \mid z^2$이므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid z$이다.

$ax^2 = z^2 - by^2$은 $p^2$의 배수이다. $a = pa'$이라 쓰면 $p \mid a'x^2$이고, $p^2 \nmid a$이므로 $p \nmid a'$이다. 유클리드 보조정리의 (1)에 의해 $p \mid x$이다. $x$, $y$, $z$를 $p$로 나눈 세 정수도 $(0, 0, 0)$이 아닌 해이고 절댓값의 합이 더 작으므로 모순이다.

**(2)의 증명.** $\lambda(v - 1)$은 차례로 $2 \cdot 21 = 42$, $4 \cdot 33 = 132$, $2 \cdot 45 = 90$, $2 \cdot 105 = 210$이고 표의 $k(k - 1)$과 같다. $v$는 모두 짝수이고 $n = 5, 8, 8, 13$이다. $2^2 < 5 < 8 < 3^2 < 13 < 4^2$이므로 이 수들은 제곱수가 아니다. [[bruck-ryser-chowla-theorem|브루크–라이저–촐라 정리]]의 (1)에 의해 설계가 없다.

**(3)의 증명.** $k(k - 1) = (4m + 3)(4m + 2) = 16m^2 + 20m + 6 = 2(v - 1)$이다. $v$는 짝수이고 $n = 4m + 1$이다. $m = 2j + 1$($j \ge 0$)로 쓰면 $n = 8j + 5$는 홀수이다. $n$이 제곱수라면 $n = (2i + 1)^2 = 4i(i + 1) + 1$인 정수 $i$가 있고, $i(i + 1)$이 짝수이므로 $n \equiv 1 \pmod 8$이다. $n \equiv 5 \pmod 8$이므로 모순이다. 따라서 $n$은 제곱수가 아니고, 브루크–라이저–촐라 정리의 (1)에 의해 설계가 없다.

**(4)의 증명.** $\lambda(v - 1)$은 차례로 $2 \cdot 28 = 56 = 8 \cdot 7$, $1 \cdot 42 = 7 \cdot 6$, $3 \cdot 52 = 156 = 13 \cdot 12$, $2 \cdot 66 = 132 = 12 \cdot 11$이다. $29$와 $53$은 $4$로 나눈 나머지가 $1$이고 $43$과 $67$은 $3$이며, $n = k - \lambda$는 $6, 6, 10, 10$이므로 방정식은 표와 같다. 설계가 있으면 브루크–라이저–촐라 정리의 (2)에 의해 이 방정식에 $(0, 0, 0)$이 아닌 정수해가 있다.

그런데 $3 \mid 6$이고 $9 \nmid 6$이며, $5 \mid 10$이고 $25 \nmid 10$이다. 정수의 제곱을 $3$으로 나눈 나머지는 $0$이나 $1$이고, $5$로 나눈 나머지는 $0$, $1$, $4$ 가운데 하나이다. $y^2$의 계수 $2$와 $-1$은 $3$으로 나눈 나머지가 $2$이고, $3$과 $-2$는 $5$로 나눈 나머지가 $3$이다. 따라서 네 경우 모두 (1)의 가정이 성립하고, 해는 $(0, 0, 0)$뿐이므로 모순이다.

**(5)의 증명.** $\lambda(v - 1)$은 차례로 $30 = 6 \cdot 5$, $12 = 4 \cdot 3$, $20 = 5 \cdot 4$, $72 = 9 \cdot 8$, $110 = 11 \cdot 10$이다. $16$은 짝수이고, $25$는 $4$로 나눈 나머지가 $1$, $7$, $11$, $111$은 $3$이며, $n$은 차례로 $4, 2, 3, 6, 10$이므로 방정식의 오른쪽은 표와 같다. $4 = 2^2$이고, $0 = 2 - 2$, $1 = 3 - 2$, $9 = 6 + 3$, $9 = 10 - 1$이므로 진술에 적은 $(x, y, z)$는 모두 해이다.
:::

## 예시와 반례

:::example[(22, 7, 2)를 처음부터 심사하기]
점이 $22$개이고 블록의 크기가 $7$이며 두 점을 함께 담은 블록이 $2$개인 설계를 찾는다고 합시다. [[block-design|블록 설계]]의 (1)에서 $6r = 2 \cdot 21$이므로 $r = 7$이고, (2)에서 $7b = 22 \cdot 7$이므로 $b = 22$입니다. 모두 정수이고 $b = v$이므로 피셔 부등식에도 어긋나지 않습니다. 있다면 대칭 설계여야 하는데, $n = 5$가 제곱수가 아니므로 (2)에 의해 없습니다. (3)에서 $m = 1$인 경우이기도 합니다.
:::

:::example[막히지 않는 것 가운데 있는 것]
(5)의 매개변수 가운데 $(7, 4, 2)$, $(11, 5, 2)$, $(16, 6, 2)$인 설계는 [[block-design-examples|블록 설계의 예]]의 (2), (5), (6)에서 직접 만들었습니다. 있다는 것을 안 것은 만들었기 때문이고, 정리의 조건이 맞기 때문이 아닙니다.
:::

:::counterexample[(1)에서 $p^2 \nmid a$를 빼면]
$a = 9$, $b = 2$, $p = 3$이면 $p \mid a$이고 $c^2 \equiv 2 \pmod 3$인 정수 $c$는 없습니다. 그러나 $z^2 = 9x^2 + 2y^2$에는 $(x, y, z) = (1, 0, 3)$이라는 해가 있습니다. 증명에서 $ax^2$이 $p^2$의 배수라는 것으로부터 $x$가 $p$의 배수라는 것을 얻는 단계가 깨집니다.
:::

## 확인 질문

:::check[(1)로 해가 없음을 보이지 못하면 해가 있습니까?]
그렇다고 말할 수 없습니다. (1)은 소수 하나를 골라 해가 없음을 보이는 충분조건입니다. 가정에 맞는 소수를 찾지 못했다는 것만으로는 해가 있는지 알 수 없습니다. (5)처럼 해가 있다고 말하려면 해를 하나 적어 보이면 됩니다.
:::

:::check[$z^2 = 14x^2 - y^2$에 $(0, 0, 0)$이 아닌 정수해가 있습니까? 이것은 어떤 대칭 설계에 관한 방정식입니까?]
없습니다. $7 \mid 14$, $49 \nmid 14$이고, 정수의 제곱을 $7$로 나눈 나머지는 $0$, $1$, $2$, $4$뿐이어서 $-1 \equiv 6$은 나오지 않습니다. (1)에서 $p = 7$로 둡니다. $n = 14$, $\lambda = 1$이면 $k = 15$, $v = 15 \cdot 14 + 1 = 211$이고 $211 \equiv 3 \pmod 4$이므로, 이 방정식은 대칭 $2$-$(211, 15, 1)$ 설계, 곧 위수 $14$인 유한 사영평면에 관한 것입니다. 그런 평면은 없습니다.
:::
