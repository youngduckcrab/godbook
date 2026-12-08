---
title: 유리수와 멈추는 전개
title_en: Rational Numbers and Terminating Expansions
aliases: [유리수의 연분수 전개는 멈춘다, 무한 연분수의 값은 무리수, 무리수의 연분수 전개, rational iff terminating expansion, the value of an infinite continued fraction is irrational]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 무한 단순 연분수의 값은 무리수이다. 따라서 실수 x 의 연분수 전개가 멈추는 것은 정확히 x 가 유리수일 때이고, 그때 전개는 x 의 끝항이 1 이 아닌 유한 단순 연분수 표현이다. 무리수의 전개는 멈추지 않고, 무리수는 유한 단순 연분수 표현을 갖지 않는다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, rational-and-irrational-numbers, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, rationals-as-finite-continued-fractions, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.3절 Infinite Continued Fractions, 5.3.2 소절, Proposition 5.3.12 (p.107); 5.4절 The Continued Fraction of e 첫머리 (p.107); 5.5절 Quadratic Irrationals 첫머리 (p.111), Theorem 5.5.5 의 (⇒) 증명 끝 (p.113)
    checked: original
    note: "Proposition 5.3.12(p.107)는 x 가 유리수이면 연분수 절차가 낸 열이 끝난다고 진술하며 이 항목의 (2)의 한 방향이다. 출처의 증명은 Algorithm 1.1.13(최대공약수 알고리즘)으로 얻은 표현 [b0, …, bm] 에서 m > 0 이면 [b1, …, bm] > 1 이어서 절차가 a0 = b0, t0 = 1/[b1, …, bm] 을 고른다고 하고 '이 논법을 충분히 되풀이하면' 으로 끝낸다. 이 항목은 이 방향을 실수의 연분수 전개의 (4)와 유리수와 유한 단순 연분수의 (3)으로 진술한다. Theorem 5.5.5 의 (⇒) 증명 끝(p.113)은 무한 단순 연분수의 값에 절차를 쓰면 그 연분수가 돌아온다는 것과 Proposition 5.3.12 로 그 값이 유리수가 아니라고 적으며, 이 항목의 (1)과 같은 결론이다. 이 항목의 (1)은 |q_n x − p_n| < 1/q_{n+1} 과 정수 논법으로 증명한다. 5.5절 첫머리(p.111)는 √2 의 연분수를 [1, 2, 2, 2, 2, 2, …] 로 적으며, 예 '$\\sqrt{2}$가 무리수라는 것을 전개로 보기' 의 전개와 같다. 5.4절 첫머리(p.107)는 Euler 가 e 의 연분수가 무한하다는 것으로 e 가 무리수임을 증명했다고 적으며, (1)을 쓰는 같은 발상이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 简单连分数 소절, continued-fraction.md:54, 72; 二次无理数 소절, 1378"
    checked: original
    note: "54행은 유한 연분수가 유리수에 대응한다고 적고, 72행은 무한 연분수가 무리수에 대응하고 모든 무리수가 연분수로 하나뿐인 방식으로 표현된다고 증명 없이 적는다. 이 항목의 (1), (2), (4)가 앞부분이고, 하나뿐이라는 것은 이 단원의 다음 항목이 진술한다. Euler 定理의 증명(1378행)은 무한 연분수가 모두 무리수라는 것을 써서 순환 연분수가 이차 무리수라고 결론짓는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것, 유한 단순 연분수 표현과 끝항이 $1$이 아닌 표현은 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 것이다. 무한 단순 연분수와 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것이고, 연분수 전개와 그것이 멈추는 것은 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다.

1. (무한 단순 연분수의 값은 무리수) 모든 무한 단순 연분수의 값은 무리수이다.
2. (유리수의 판정) 실수 $x$의 연분수 전개가 멈추는 것은 정확히 $x$가 유리수일 때이다.
3. (유리수의 전개) $x$가 유리수이면 $x$의 연분수 전개는 $x$의 끝항이 $1$이 아닌 유한 단순 연분수 표현이다. 유리수와 유한 단순 연분수의 (3)에 의해 그런 표현은 하나뿐이므로, 이것은 그 항목의 (2)로 얻는 표현과 같다.
4. (무리수의 전개) $x$가 무리수이면 $x$의 연분수 전개는 멈추지 않고, 그것은 값이 $x$인 무한 단순 연분수이다([[expansion-converges-to-number|연분수 전개의 수렴]]의 (1)). 또 무리수는 유한 단순 연분수 표현을 갖지 않는다.
:::

:::english
Arithmetic, order and absolute value of real numbers, rational and irrational numbers, finite simple continued fractions, finite simple continued fraction representations and the representation whose last term is not $1$, infinite simple continued fractions with their values, and the continued fraction expansion and its stopping are as in the corresponding entries.

1. (Values of infinite simple continued fractions are irrational) The value of every infinite simple continued fraction is irrational.
2. (Criterion for rationality) The continued fraction expansion of a real number $x$ stops if and only if $x$ is rational.
3. (Expansion of a rational number) If $x$ is rational, its continued fraction expansion is the finite simple continued fraction representation of $x$ whose last term is not $1$. Since that representation is unique, it is the one obtained from the Euclidean algorithm in the entry on rationals and finite simple continued fractions.
4. (Expansion of an irrational number) If $x$ is irrational, its continued fraction expansion does not stop, and it is an infinite simple continued fraction with value $x$. Moreover an irrational number has no finite simple continued fraction representation.
:::

## 직관

무한 단순 연분수의 값 $x$가 분수 $\dfrac{u}{v}$라고 해 봅시다. 수렴분수의 오차 식은 $q_n x - p_n$이 $0$이 아니면서 그 크기가 $\dfrac{1}{q_{n+1}}$보다 작다고 말합니다. 여기에 $|v|$를 곱하면 $q_n u - p_n v$는 $0$이 아닌 정수인데 크기가 $\dfrac{|v|}{q_{n+1}}$보다 작습니다. 분모 $q_{n+1}$은 한없이 커지므로 언젠가 이 크기가 $1$ 이하가 되어, $0$이 아닌 정수가 $1$보다 작아지는 모순이 생깁니다(1). $\dfrac{u}{v}$와 다른 분수 $\dfrac{p}{q}$($p$는 정수, $q$는 자연수)에서는 $|qu - pv|$가 $1$ 이상이어서 $\Bigl|\dfrac{u}{v} - \dfrac{p}{q}\Bigr| \ge \dfrac{1}{q|v|}$이므로, 유리수는 자기와 다른 분수로 지나치게 잘 근사될 수 없다는 것입니다.

(1)에 이 단원의 앞 항목들을 더하면 전개가 멈추지 않는 수는 무리수이고([[expansion-converges-to-number|연분수 전개의 수렴]]에 의해 그 수가 무한 단순 연분수의 값이므로), 멈추는 수는 유리수입니다([[continued-fraction-algorithm|실수의 연분수 전개]]의 (4)). 그래서 "전개가 멈추는가"는 "유리수인가"와 같은 질문입니다(2).

## 증명

:::idea
(1)은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (5)의 마지막 부등식 $0 < |q_n x - p_n| < \dfrac{1}{q_{n+1}}$에 분모 $|v|$를 곱해 정수 논법을 쓴다. (2)의 한 방향은 실수의 연분수 전개의 (4)이고, 다른 방향은 연분수 전개의 수렴의 (1)과 이 항목의 (1)이다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 수렴분수와 점화식의 번호는 "점화식 (6)"처럼, 행렬식 항등식 항목의 번호는 "행렬식 (5)의 (iii)"처럼, 연분수의 꼬리와 완전몫의 번호는 "꼬리 (5)"처럼, 실수의 연분수 전개의 번호는 "전개 (4)"처럼, 유리수와 유한 단순 연분수의 번호는 "유리수 표현 (3)"처럼, 절댓값의 번호는 "절댓값 (1)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다.

**(1)** $a$를 무한 단순 연분수 $a_0, a_1, a_2, \dots$, 그 값을 $x$라 하고, $p_k$, $q_k$를 $a$의 것이라 하자. 점화식 (6)에 의해 $k \ge -1$에서 $p_k$, $q_k$는 정수이고, 행렬식 (6)에 의해 행렬식 (5)는 모든 $k \ge 0$에서 쓸 수 있다.

$x$가 유리수라고 하고 모순을 이끌어 내자. 유리수의 정의에 의해 $x = \dfrac{u}{v}$인 정수 $u$, $v$($v \ne 0$)가 있다. $w = |v|$로 두면 절댓값 (1)에 의해 $w$는 $v$이거나 $-v$이므로 정수이고, 절댓값 (2)에 의해 $w > 0$이므로 (Z1)에 의해 $w \ge 1$, 곧 $w$는 자연수이다.

$n \ge 0$에 대하여 $m_n = q_n u - p_n v$로 두면 $m_n$은 정수이고 $m_n = v(q_n x - p_n)$이다. 꼬리 (5)에 의해 $\dfrac{1}{q_n + q_{n+1}} < |q_n x - p_n| < \dfrac{1}{q_{n+1}}$이고 $q_n + q_{n+1} > 0$이므로 $0 < |q_n x - p_n|$이다. 따라서 절댓값 (4)에 의해 $|m_n| = w\,|q_n x - p_n|$이고, $w > 0$이므로 순서 (4)의 (i)에 의해
$$
0 < |m_n| < \frac{w}{q_{n+1}}
$$
이다. $|m_n|$은 정수이고 $0 < |m_n|$이므로 (Z1)에 의해 $1 \le |m_n|$이고, 순서 (1)의 (v)에 의해 $1 < \dfrac{w}{q_{n+1}}$이다. $q_{n+1} > 0$을 곱하면 순서 (4)의 (i)에 의해 $q_{n+1} < w$이다.

이것을 $n = w - 1 \ge 0$에 쓰면 $q_w < w$이다. 그러나 행렬식 (5)의 (iii)에 의해 $q_w \ge w$이므로 순서 (1)의 (i)와 어긋난다. 따라서 $x$는 유리수가 아니고, 무리수이다.

**(2)** $x$의 전개가 멈추면 전개 (4)에 의해 $x$는 유리수이다. 거꾸로 $x$의 전개가 멈추지 않으면, 전개 (5)에 의해 $x$의 연분수 전개는 무한 단순 연분수이고 연분수 전개의 수렴의 (1)에 의해 그 값은 $x$이므로, (1)에 의해 $x$는 무리수이다. 따라서 $x$가 유리수이면 전개는 멈춘다.

**(3)** $x$가 유리수이면 (2)에 의해 전개는 어떤 $N$에서 멈추고, 전개 (4)에 의해 전개 $a_0, \dots, a_N$은 $x$의 끝항이 $1$이 아닌 유한 단순 연분수 표현이다. 유리수 표현 (2)는 $x$의 끝항이 $1$이 아닌 표현 하나를 주고, 유리수 표현 (3)에 의해 둘은 항의 개수와 모든 항이 같다.

**(4)** $x$가 무리수이면 (2)에 의해 전개는 멈추지 않고, 전개 (5)와 연분수 전개의 수렴의 (1)에 의해 전개는 값이 $x$인 무한 단순 연분수이다. $x$가 유한 단순 연분수 표현을 가지면 유리수 표현 (1)에 의해 $x$는 유리수이므로, 무리수는 그런 표현을 갖지 않는다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{2}$가 무리수라는 것을 전개로 보기]
$1 < 2 < 4$이므로 $1 < \sqrt{2} < 2$이고 $a_0 = 1$입니다. $(\sqrt{2} - 1)(\sqrt{2} + 1) = 1$이므로
$$
\begin{aligned}
\xi_1 &= \frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1, \\
\xi_2 &= \frac{1}{\xi_1 - 2} = \frac{1}{\sqrt{2} - 1} = \xi_1
\end{aligned}
$$
이고, $2 < \xi_1 < 3$이므로 $a_1 = 2$입니다. $\xi_{n+1} = g(\xi_n)$이므로 귀납으로 모든 $n \ge 1$에서 $\xi_n = \xi_1$이고, $\xi_0$과 $\xi_1$은 정수가 아니므로 전개는 멈추지 않습니다. (2)에 의해 $\sqrt{2}$는 무리수입니다. 제곱근이 무리수라는 것을 짝수와 홀수로 따지는 대신, 전개가 되풀이된다는 것으로 본 것입니다.
:::

:::counterexample[유리수 $\tfrac{2}{7}$에서 $7(q_n x - p_n)$의 값]
(1)의 증명은 $q_n x - p_n$이 $0$이 아니라는 것(무한 단순 연분수에서 성립하는 꼬리의 (5))에 기댑니다. 유리수 $x = \tfrac{2}{7}$의 전개는 $0, 3, 2$($N = 2$)이고 $p_{-1}, \dots, p_2 = 1, 0, 1, 2$, $q_{-1}, \dots, q_2 = 0, 1, 3, 7$입니다. $7(q_n x - p_n) = 2q_n - 7p_n$은 $n = 0, 1, 2$에서 차례로 $2$, $-1$, $0$이어서, 정수이고 크기는 줄어들지만 마지막에 $0$이 됩니다. 유한한 전개에서는 마지막 수렴분수가 $x$ 자신이므로 (1)의 논법이 쓰는 "$0$이 아닌 정수"가 사라집니다.
:::

## 확인 질문

:::check[무한 단순 연분수 $[1; 3, 5, 7, \dots]$($a_k = 2k + 1$)의 값은 유리수인가?]
아닙니다. 항이 무한히 이어지는 단순 연분수이므로 (1)에 의해 그 값은 무리수입니다. 값을 따로 계산하지 않아도 됩니다.
:::

:::check[$x$가 무리수이고 $m$이 정수이면 $x + m$의 연분수 전개는 멈추는가?]
멈추지 않습니다. $x + m$이 유리수 $\tfrac{u}{v}$이면 $x = \tfrac{u - mv}{v}$도 유리수가 되므로 $x + m$은 무리수이고, (4)에 의해 그 전개는 멈추지 않습니다.
:::
