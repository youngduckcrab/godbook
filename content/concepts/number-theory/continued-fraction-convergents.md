---
title: 수렴분수와 점화식
title_en: Convergents and Their Recurrence
aliases: [수렴분수, 연분수의 수렴분수, 수렴분수의 점화식, convergent, convergents of a continued fraction, partial convergent]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 유한 연분수 [a₀; a₁, …, aₘ] 에 대하여 p₋₁ = 1, q₋₁ = 0, p₀ = a₀, q₀ = 1, pₖ = aₖpₖ₋₁ + pₖ₋₂, qₖ = aₖqₖ₋₁ + qₖ₋₂ 로 정하면 k번째 수렴분수 [a₀; …, aₖ] 는 pₖ/qₖ 이다. 마지막에 양의 실수 t 를 붙인 [a₀; …, aₖ, t] = (tpₖ + pₖ₋₁)/(tqₖ + qₖ₋₁), pₖ, qₖ 가 앞 항에만 기댄다는 것, qₖ > 0, 단순 연분수에서 정수라는 것, 무한 열에서도 같다는 것을 함께 진술한다.
requires: [two-term-recurrence, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, finite-continued-fraction]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.2절 Finite Continued Fractions, 5.2.1 소절 Partial Convergents, Definition 5.2.4, Proposition 5.2.5 (p.97); Corollary 5.2.10 (pp.98–99); 5.2.2 소절, Proposition 5.2.13 의 증명 (p.100); 5.3절, Theorem 5.3.10 의 증명 (p.106); 5.2.1 소절, SAGE Example 5.2.11 (p.99); 5.5절, Theorem 5.5.5 의 증명 (pp.112–113)
    checked: original
    note: "Definition 5.2.4 는 n번째 수렴분수(convergent)를 [a0, …, an] 으로 정의하고, p_{−2} = 0, p_{−1} = 1, q_{−2} = 1, q_{−1} = 0 에서 시작해 pn = an p_{n−1} + p_{n−2}, qn = an q_{n−1} + q_{n−2} 를 둔다. 이 항목은 p_{−2}, q_{−2} 를 두지 않고 p_0 = a0, q_0 = 1 을 따로 둔다(그 값은 출처의 점화식이 주는 값과 같다). 출처는 이 정의 앞에서 a_i 가 정수라고 가정하지 않는다고 적는다. Proposition 5.2.5 는 [a0, …, an] = pn/qn 이고, 증명은 [a0, …, an] = [a0, …, a_{n−2}, a_{n−1} + 1/an] 에 길이 n − 1 인 연분수에 대한 귀납 가정을 쓴다. 그 귀납 가정을 쓰려면 바뀐 연분수의 p_{n−2}, p_{n−3} 이 원래 연분수의 것과 같아야 하는데, 출처는 이것을 따로 말하지 않는다. 이 항목은 그것을 (1)로 진술하고, (3)을 (4)의 (i)에서 얻는다. (4)의 (i)의 꼴은 출처 Theorem 5.3.10 의 증명(p.106)이 'Proposition 5.2.5 (which we apply in a case when the partial quotients of the continued fraction are not integers)' 라며 마지막 항이 1/tn 인 연분수에 Proposition 5.2.5 를 써서 얻는 x = ((1/tn)·pn + p_{n−1})/((1/tn)·qn + q_{n−1}) 과 같은 식이다. Theorem 5.5.5 의 (⇒) 증명(p.112)도 α = [a_{n+1}, …, a_{n+h}, α] 에 'Here we use that α is the last partial quotient' 라며 Proposition 5.2.5 를 써서 α = (αp_{n+h} + p_{n+h−1})/(αq_{n+h} + q_{n+h−1}) 을 얻고, (⇐) 증명(p.113)은 α = [a0, …, a_{n−1}, rn] 에서 α = (rn p_{n−1} + p_{n−2})/(rn q_{n−1} + q_{n−2}) 를 적는다. 둘 다 (4)의 (i)의 꼴이다. Corollary 5.2.10 의 첫 문장(단순 연분수에서 pn, qn 은 정수)은 (5)에 해당한다. 5.2.2 소절의 Proposition 5.2.13 의 증명(p.100)은 'The an are positive for n ≥ 1, so the qn are positive' 라고 적으며, 이것이 (2)의 첫 문장이다. SAGE Example 5.2.11(p.99)은 [1, 2, 3, 4, 5] 의 수렴분수와 pn, qn 을 늘어놓으며, 예 '$[2; 3, 1, 4]$의 수렴분수' 와 같은 종류의 계산이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数 절, 递推关系 소절, continued-fraction.md:111–210; 分式线性变换 절, continued-fraction.md:1153–1242"
    checked: original
    note: "출처는 k번째 수렴분수(渐近分数) x_k = [a_0, …, a_k] 를 기약분수 p_k/q_k 로 쓰고 p_k = a_k p_{k−1} + p_{k−2}, q_k = a_k q_{k−1} + q_{k−2} 를 (형식) 분수 p_{−1}/q_{−1} = 1/0, p_{−2}/q_{−2} = 0/1 에서 시작한다(155–167행). 증명은 행렬 M(a) = (a 1; 1 0) 의 곱 M(a_0)⋯M(a_k) 가 (p_k p_{k−1}; q_k q_{k−1}) 라는 것으로 한다(170–199행). 황금비의 수렴분수 x_k = F_{k+2}/F_{k+1} 을 예로 든다(115–131행). 1219행은 x = [a_0, …, a_k, r_{k+1}] 에서 x = (p_k r_{k+1} + p_{k−1})/(q_k r_{k+1} + q_{k−1}) 을 분수 일차 변환의 합성으로 적으며, 이것이 (4)의 (i)의 꼴이다. 1224–1242행은 x = (p_{−1}x + p_{−2})/(q_{−1}x + q_{−2}) 에서 시작해 분수 일차 변환의 합성 공식으로 (p_k x + p_{k−1})/(q_k x + q_{k−1}) 을 귀납으로 얻으며, (4)의 (i)을 k 에 대한 귀납으로 보이는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 유한 연분수와 그 값 $[a_0; a_1, \dots, a_n]$, 항, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이다.

**정의.** $m$을 $0$ 이상인 정수, $a_0, a_1, \dots, a_m$을 유한 연분수라 하자. 다음을 만족하는 실수 $p_k$, $q_k$($-1 \le k \le m$인 정수 $k$)는 정확히 한 벌씩 있다(아래 증명).
$$
\begin{aligned}
p_{-1} &= 1, \quad p_0 = a_0, \\
q_{-1} &= 0, \quad q_0 = 1, \\
p_k &= a_k p_{k-1} + p_{k-2}, \\
q_k &= a_k q_{k-1} + q_{k-2}
\end{aligned}
$$
(아래 두 식은 $1 \le k \le m$인 모든 $k$에서). $0 \le k \le m$인 정수 $k$에 대하여 유한 연분수 $a_0, \dots, a_k$의 값 $[a_0; a_1, \dots, a_k]$를 $a_0, \dots, a_m$의 **$k$번째 수렴분수**(the $k$th convergent)라 한다. $p_k$, $q_k$는 늘 첨자를 붙여 쓰고, 첨자 $-2$ 이하의 $p$, $q$는 두지 않는다.

다음이 성립한다. 아래에서 $x = [a_0; a_1, \dots, a_m]$이다.

1. (앞 항에만 기댄다) $b_0, b_1, \dots, b_{m'}$이 또 하나의 유한 연분수이고 그 $p$, $q$를 $\tilde p_k$, $\tilde q_k$라 하자. $0 \le l \le m$, $l \le m'$이고 $0 \le k \le l$인 모든 $k$에서 $a_k = b_k$이면, $-1 \le k \le l$인 모든 $k$에서 $\tilde p_k = p_k$, $\tilde q_k = q_k$이다. 특히 $0 \le l \le m$이면 유한 연분수 $a_0, \dots, a_l$의 $p_k$, $q_k$($-1 \le k \le l$)는 $a_0, \dots, a_m$의 것과 같다.
2. (분모의 부호) $0 \le k \le m$인 모든 $k$에서 $q_k > 0$이다. $a_0 > 0$이면 $0 \le k \le m$인 모든 $k$에서 $p_k > 0$이다.
3. (수렴분수) $0 \le k \le m$인 모든 $k$에서
   $$
   [a_0; a_1, \dots, a_k] = \frac{p_k}{q_k}
   $$
   이다. 특히 $x = \dfrac{p_m}{q_m}$이다.
4. (마지막에 실수를 붙인 값)
   - (i) $0 \le k \le m$이고 $t$가 양의 실수이면 $t q_k + q_{k-1} > 0$이고
     $$
     \begin{aligned}
     &[a_0; a_1, \dots, a_k, t] \\
     &\quad = \frac{t p_k + p_{k-1}}{t q_k + q_{k-1}}
     \end{aligned}
     $$
     이다.
   - (ii) $1 \le k \le m$이고 $u = [a_k; a_{k+1}, \dots, a_m]$이면 $u > 0$, $u q_{k-1} + q_{k-2} > 0$이고
     $$
     x = \frac{u p_{k-1} + p_{k-2}}{u q_{k-1} + q_{k-2}}
     $$
     이다.
5. (단순 연분수) $a_0, \dots, a_m$이 유한 단순 연분수이면 $-1 \le k \le m$인 모든 $k$에서 $p_k$, $q_k$는 정수이고, $0 \le k \le m$인 모든 $k$에서 $q_k \ge 1$이다. 따라서 수렴분수 $[a_0; \dots, a_k] = p_k/q_k$와 $x$는 [[rational-and-irrational-numbers|유리수]]이다.
6. (무한 열) $0$ 이상인 정수 전체의 집합 $\mathbb{Z}_{\ge 0}$에서 $\mathbb{R}$로의 함수 $a$(값 $a_k$)가 $k \ge 1$인 모든 $k$에서 $a_k > 0$을 만족한다고 하자. 그러면 $-1$ 이상인 정수 전체의 집합에서 $\mathbb{R}$로의 함수 $p$, $q$(값 $p_k$, $q_k$)로서 $p_{-1} = 1$, $p_0 = a_0$, $q_{-1} = 0$, $q_0 = 1$이고 $k \ge 1$인 모든 $k$에서 $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$인 것이 정확히 한 쌍 있다. 모든 $m \ge 0$에서 $-1 \le k \le m$인 $p_k$, $q_k$는 유한 연분수 $a_0, \dots, a_m$의 $p_k$, $q_k$와 같다. 따라서 (2)–(5)는 $m$을 $k \le m$인 아무 수로 잡아 모든 $k \ge 0$에서 성립하고, $a_0$이 정수이고 $k \ge 1$에서 $a_k$가 자연수이면 모든 $k \ge -1$에서 $p_k$, $q_k$는 정수이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, and finite continued fractions, their values $[a_0; a_1, \dots, a_n]$, terms and finite simple continued fractions are as in the entry on finite continued fractions.

**Definition.** Let $m$ be an integer $\ge 0$ and $a_0, a_1, \dots, a_m$ a finite continued fraction. There is exactly one family of real numbers $p_k$, $q_k$ (integers $-1 \le k \le m$) with $p_{-1} = 1$, $p_0 = a_0$, $q_{-1} = 0$, $q_0 = 1$, and $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$ for every $1 \le k \le m$ (see the proof). For integers $0 \le k \le m$, the value $[a_0; a_1, \dots, a_k]$ of the finite continued fraction $a_0, \dots, a_k$ is called the **$k$th convergent** of $a_0, \dots, a_m$. We always write $p_k$, $q_k$ with a subscript, and there are no $p$, $q$ with subscript $\le -2$.

The following hold. Below, $x = [a_0; a_1, \dots, a_m]$.

1. (Dependence on the first terms only) Let $b_0, b_1, \dots, b_{m'}$ be another finite continued fraction with numbers $\tilde p_k$, $\tilde q_k$. If $0 \le l \le m$, $l \le m'$ and $a_k = b_k$ for every $0 \le k \le l$, then $\tilde p_k = p_k$ and $\tilde q_k = q_k$ for every $-1 \le k \le l$. In particular, for $0 \le l \le m$ the $p_k$, $q_k$ ($-1 \le k \le l$) of $a_0, \dots, a_l$ are those of $a_0, \dots, a_m$.
2. (Sign of the denominators) $q_k > 0$ for every $0 \le k \le m$. If $a_0 > 0$, then $p_k > 0$ for every $0 \le k \le m$.
3. (Convergents) For every $0 \le k \le m$, $[a_0; a_1, \dots, a_k] = p_k/q_k$. In particular $x = p_m/q_m$.
4. (Value with a real number appended)
   - (i) If $0 \le k \le m$ and $t$ is a positive real number, then $t q_k + q_{k-1} > 0$ and $[a_0; a_1, \dots, a_k, t] = (t p_k + p_{k-1})/(t q_k + q_{k-1})$.
   - (ii) If $1 \le k \le m$ and $u = [a_k; a_{k+1}, \dots, a_m]$, then $u > 0$, $u q_{k-1} + q_{k-2} > 0$ and $x = (u p_{k-1} + p_{k-2})/(u q_{k-1} + q_{k-2})$.
5. (Simple continued fractions) If $a_0, \dots, a_m$ is a finite simple continued fraction, then $p_k$, $q_k$ are integers for every $-1 \le k \le m$ and $q_k \ge 1$ for every $0 \le k \le m$. Hence the convergents $[a_0; \dots, a_k] = p_k/q_k$ and $x$ are rational numbers.
6. (Infinite sequences) Let $a$ be a function from the set $\mathbb{Z}_{\ge 0}$ of integers $\ge 0$ to $\mathbb{R}$ (values $a_k$) with $a_k > 0$ for every $k \ge 1$. Then there is exactly one pair of functions $p$, $q$ from the set of integers $\ge -1$ to $\mathbb{R}$ (values $p_k$, $q_k$) with $p_{-1} = 1$, $p_0 = a_0$, $q_{-1} = 0$, $q_0 = 1$ and $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$ for every $k \ge 1$. For every $m \ge 0$, the $p_k$, $q_k$ with $-1 \le k \le m$ are those of the finite continued fraction $a_0, \dots, a_m$. Hence (2)–(5) hold for every $k \ge 0$, taking for $m$ any number with $k \le m$, and if $a_0$ is an integer and $a_k$ is a natural number for $k \ge 1$, then $p_k$, $q_k$ are integers for every $k \ge -1$.
:::

## 직관

연분수의 값을 정의대로 구하려면 마지막 항부터 거꾸로 계산해야 하므로, 항을 하나 더 붙일 때마다 처음부터 다시 계산해야 합니다. 점화식 $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$는 앞에서부터 계산하는 길입니다. 바로 앞의 두 분자와 두 분모만 기억하면 다음 수렴분수의 분자와 분모가 나옵니다.

핵심은 (4)의 (i)입니다. $[a_0; \dots, a_k, t]$를 마지막 항 $t$의 함수로 보면 $\dfrac{t p_k + p_{k-1}}{t q_k + q_{k-1}}$ 꼴, 곧 "일차식 나누기 일차식"입니다. 항을 하나 더 붙이는 것은 $t$ 자리에 $a_{k+1} + \dfrac{1}{t'}$을 넣는 것이고, 분자와 분모에 $t'$을 곱해 정리하면 같은 꼴이 다시 나오는데, 그때 새 계수가 바로 $p_{k+1}$, $q_{k+1}$입니다. $t$ 자리에 다음 항 $a_{k+1}$을 그대로 넣으면 수렴분수 $p_{k+1}/q_{k+1}$이 됩니다.

$p_k$, $q_k$는 $a_0, \dots, a_k$에만 기대므로(1), 뒤에 어떤 항이 이어지든 $k$번째 수렴분수는 같습니다. 무한히 이어지는 열에서도 수렴분수를 같은 식으로 정할 수 있는 것은 이 때문입니다(6).

## 증명

:::idea
$p_k$, $q_k$는 두 항으로 정하는 점화식으로 정한다. (4)의 (i)을 $k$에 대한 귀납으로 보이되, 귀납 단계에서는 마지막 두 항 $a_k, t$를 하나의 항 $a_k + 1/t$로 합친 연분수에 귀납 가정을 쓴다. (3)은 (4)의 (i)에 $t = a_k$를 넣은 것이다.
:::

:::hint
(4)의 (i)의 귀납 단계에서 $t' = a_k + \dfrac{1}{t}$로 두고, $\dfrac{t' p_{k-1} + p_{k-2}}{t' q_{k-1} + q_{k-2}}$의 분자와 분모에 $t$를 곱한다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (2)의 (iv)"처럼, 유한 연분수의 번호는 "연분수 (3)의 (ii)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 귀납은 [[mathematical-induction|수학적 귀납법]]의 시작점이 $m$인 꼴이다.

**정의가 올바른 까닭.** [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $g : \mathbb{Z}_{\ge 0} \times (\mathbb{R} \times \mathbb{R}) \to \mathbb{R}$를 $j + 1 \le m$이면 $g(j, (\sigma, \tau)) = a_{j+1}\tau + \sigma$, 그 밖에는 $g(j, (\sigma, \tau)) = 0$으로 정한다. [[two-term-recurrence|두 항으로 정하는 점화식]]의 (2)에 의해 함수 $P : \mathbb{Z}_{\ge 0} \to \mathbb{R}$로서 $P_0 = 1$, $P_1 = a_0$이고 $P_{j+2} = g(j, (P_j, P_{j+1}))$인 것이 있고, 같은 $g$로 $Q_0 = 0$, $Q_1 = 1$인 $Q$가 있다. $-1 \le k \le m$에서 $p_k = P_{k+1}$, $q_k = Q_{k+1}$로 두면 $p_{-1} = 1$, $p_0 = a_0$, $q_{-1} = 0$, $q_0 = 1$이고, $1 \le k \le m$이면 $j = k - 1$이 $j + 1 \le m$을 만족하므로 $p_k = P_{j+2} = a_k P_{j+1} + P_j = a_k p_{k-1} + p_{k-2}$이며 $q_k$도 같다.

한 벌뿐이라는 것: $p'_k$, $q'_k$($-1 \le k \le m$)도 같은 조건을 만족하면, $-1 \le k \le m$에서 "$p'_{k'} = p_{k'}$가 $-1 \le k' \le k$인 모든 $k'$에서 성립한다"를 $k$에 대한 귀납으로 보인다. $k = -1$이면 $p'_{-1} = 1 = p_{-1}$이다. $k = 0$이면 $p'_0 = a_0 = p_0$이다. $1 \le k + 1 \le m$이고 $k$까지 같으면 $p'_{k+1} = a_{k+1} p'_k + p'_{k-1} = a_{k+1} p_k + p_{k-1} = p_{k+1}$이다. $q$도 같다. 이 논법은 (1)의 증명에도 그대로 쓴다.

**(1)** $-1 \le k \le l$에서 $\tilde p_k$, $\tilde q_k$와 $p_k$, $q_k$는 둘 다 처음 값이 $1, a_0 = b_0$과 $0, 1$이고, $1 \le k \le l$에서 $a_k = b_k$이므로 같은 점화식 $p_k = a_k p_{k-1} + p_{k-2}$를 만족한다. 위의 귀납을 $k \le l$까지 하면 같다.

**(2)** "$q_{k-1} \ge 0$이고 $q_k > 0$"을 $0 \le k \le m$에서 $k$에 대한 귀납으로 보인다. $k = 0$이면 $q_{-1} = 0$, $q_0 = 1 > 0$(순서 (5)의 (ii))이다. $k + 1 \le m$이고 $q_{k-1} \ge 0$, $q_k > 0$이면 $q_k \ge 0$이고, $a_{k+1} > 0$이므로 순서 (4)의 (i)에 의해 $a_{k+1} q_k > 0$이며, 순서 (2)의 (iv)에 의해 $q_{k+1} = a_{k+1} q_k + q_{k-1} > 0 + 0 = 0$이다. $a_0 > 0$이면 $p_{-1} = 1 > 0$, $p_0 = a_0 > 0$이고 같은 귀납으로 $p_k > 0$이다.

**(4)** (i) $0 \le k \le m$에서 명제 "모든 양의 실수 $t$에 대하여 $t q_k + q_{k-1} > 0$이고 $[a_0; \dots, a_k, t] = \dfrac{t p_k + p_{k-1}}{t q_k + q_{k-1}}$이다"를 $k$에 대한 귀납으로 보인다. 연분수 (3)의 (ii)에 의해 $a_0, \dots, a_k, t$는 유한 연분수이다.

$k = 0$이면 $t q_0 + q_{-1} = t > 0$이고, 연분수 (3)의 (ii)에 의해 $[a_0; t] = a_0 + t^{-1}$이다. $t t^{-1} = 1$이므로
$$
\frac{t p_0 + p_{-1}}{t q_0 + q_{-1}} = (t a_0 + 1)t^{-1} = a_0 + t^{-1}
$$
이다((K3), (K1), (K2)).

$k \ge 1$이고 $k - 1$에서 명제가 성립한다고 하자. $t > 0$이라 하고 $t' = a_k + t^{-1}$로 두면 $a_k > 0$, $t^{-1} > 0$이므로 $t' > 0$이다. 연분수 (3)의 (ii)를 유한 연분수 $a_0, \dots, a_k$($k \ge 1$)에 쓰면 $[a_0; \dots, a_k, t] = [a_0; \dots, a_{k-1}, t']$이다. (1)에 의해 유한 연분수 $a_0, \dots, a_{k-1}$의 $p$, $q$는 위의 것과 같으므로, 귀납 가정을 $t'$에 쓰면 $D = t' q_{k-1} + q_{k-2} > 0$이고
$$
[a_0; \dots, a_k, t] = \frac{t' p_{k-1} + p_{k-2}}{D}
$$
이다. $t t' = t a_k + 1$이므로 (K3), (K1), (K2)에 의해
$$
\begin{aligned}
t(t' p_{k-1} + p_{k-2}) &= t p_k + p_{k-1}, \\
t D &= t q_k + q_{k-1}
\end{aligned}
$$
이다(예를 들어 $t(t' p_{k-1} + p_{k-2}) = (t a_k + 1)p_{k-1} + t p_{k-2} = t(a_k p_{k-1} + p_{k-2}) + p_{k-1}$). $t > 0$, $D > 0$이므로 순서 (4)의 (i)에 의해 $tD > 0$이고, 분자와 분모에 같은 수 $t \ne 0$을 곱해도 분수의 값은 같으므로($(tN)(tD)^{-1} = N D^{-1}$, (K12)의 (vi)) 명제가 $k$에서 성립한다.

(ii) $1 \le k \le m$이라 하자. 연분수 (2)에 의해 $u = [a_k; \dots, a_m] > 0$이고, 연분수 (3)의 (i)에 의해 $x = [a_0; \dots, a_{k-1}, u]$이다. (i)을 $k - 1$($0 \le k - 1 \le m$)과 $t = u$에 쓰면 된다.

**(3)** $k = 0$이면 $[a_0;] = a_0 = p_0/q_0$이다. $1 \le k \le m$이면 $[a_0; \dots, a_k]$는 유한 연분수 $a_0, \dots, a_{k-1}$에 양수 $a_k$를 붙인 것의 값이므로, (4)의 (i)을 $k - 1$과 $t = a_k$에 쓰면 $[a_0; \dots, a_k] = \dfrac{a_k p_{k-1} + p_{k-2}}{a_k q_{k-1} + q_{k-2}} = \dfrac{p_k}{q_k}$이다.

**(5)** $p_{-1}, p_0, q_{-1}, q_0$은 정수이고, 정수의 합과 곱은 정수이므로 $k$에 대한 귀납으로 모든 $p_k$, $q_k$가 정수이다. (2)에 의해 $q_k > 0$이므로 (Z1)에 의해 $q_k \ge 1$이고 $q_k \ne 0$이다. 따라서 (3)에 의해 $[a_0; \dots, a_k] = p_k/q_k$는 정수 $p_k$와 $0$이 아닌 정수 $q_k$의 몫이므로 유리수이다.

**(6)** 정의의 함수 $g$를 $g(j, (\sigma, \tau)) = a_{j+1}\tau + \sigma$로 바꿔 같은 논법을 쓰면 $p$, $q$가 있고, 같은 귀납으로 하나뿐이다. $m \ge 0$을 하나 잡으면 $-1 \le k \le m$에서 $p_k$, $q_k$는 유한 연분수 $a_0, \dots, a_m$의 $p$, $q$의 조건을 만족하므로 정의의 유일성에 의해 그것과 같다. 정수에 관한 마지막 문장은 (5)를 $m = k$로 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[2; 3, 1, 4]$의 수렴분수]
$a_0, a_1, a_2, a_3 = 2, 3, 1, 4$로 점화식을 계산하면
$$
\begin{aligned}
p_{-1}, p_0, p_1, p_2, p_3 &= 1, 2, 7, 9, 43, \\
q_{-1}, q_0, q_1, q_2, q_3 &= 0, 1, 3, 4, 19
\end{aligned}
$$
입니다(예를 들어 $p_1 = 3 \cdot 2 + 1 = 7$, $p_3 = 4 \cdot 9 + 7 = 43$). 수렴분수는 차례로 $2, \tfrac{7}{3}, \tfrac{9}{4}, \tfrac{43}{19}$이고, 마지막 것이 [[finite-continued-fraction|유한 연분수]]에서 뒤에서부터 구한 값 $\tfrac{43}{19}$과 같습니다.

(4)의 (i)을 $k = 2$에 쓰면 모든 양수 $t$에서
$$
[2; 3, 1, t] = \frac{9t + 7}{4t + 3}
$$
입니다. $t = 4$이면 $\tfrac{43}{19}$이고, $t = \tfrac{1}{2}$이면 $\tfrac{23/2}{5} = \tfrac{23}{10}$입니다. 뒤에서부터 계산해도 $[2; 3, 1, \tfrac{1}{2}] = [2; 3, 3] = 2 + \tfrac{1}{10/3} = \tfrac{23}{10}$입니다.
:::

:::example[정수가 아닌 항이 있는 $[1; \tfrac{1}{2}, 2]$]
항이 정수가 아니어도 점화식은 그대로 씁니다. $p_{-1}, p_0, p_1, p_2 = 1, 1, \tfrac{3}{2}, 4$이고 $q_{-1}, q_0, q_1, q_2 = 0, 1, \tfrac{1}{2}, 2$입니다($p_1 = \tfrac{1}{2} \cdot 1 + 1$, $p_2 = 2 \cdot \tfrac{3}{2} + 1$). (3)에 의해 값은 $\tfrac{4}{2} = 2$이고, 뒤에서부터 계산한 $1 + \dfrac{1}{1/2 + 1/2} = 2$와 같습니다. $q_1 = \tfrac{1}{2}$처럼 $p_k$, $q_k$는 정수가 아닐 수 있습니다. (5)는 단순 연분수에서의 성질입니다.
:::

:::example[첫 항이 음수인 $[-3; 2, 5]$의 수렴분수]
$p_{-1}, p_0, p_1, p_2 = 1, -3, -5, -28$이고 $q_{-1}, q_0, q_1, q_2 = 0, 1, 2, 11$입니다. 수렴분수는 $-3, -\tfrac{5}{2}, -\tfrac{28}{11}$입니다. $a_0 < 0$이므로 $p_k$는 음수이지만 $q_k$는 (2)대로 모두 양수입니다.
:::

:::counterexample[음수 $t$를 넣은 식 $(tp_1 + p_0)/(tq_1 + q_0)$]
(4)의 (i)에는 $t > 0$이 필요합니다. $[2; 3]$에서 $p_0 = 2$, $q_0 = 1$, $p_1 = 7$, $q_1 = 3$이므로 식 $\dfrac{7t + 2}{3t + 1}$에 $t = -\tfrac{1}{3}$을 넣으면 분모가 $3 \cdot (-\tfrac{1}{3}) + 1 = 0$이 되어 값이 없습니다. 이때 열 $2, 3, -\tfrac{1}{3}$은 마지막 항이 음수이므로 유한 연분수가 아니고, 실제로 뒤에서부터 계산하면 $3 + \dfrac{1}{-1/3} = 0$이 되어 그 역수가 없습니다.
:::

## 확인 질문

:::check[$[0; 2, 2, 2]$의 $p_k$, $q_k$와 값은?]
$p_{-1}, p_0, p_1, p_2, p_3 = 1, 0, 1, 2, 5$이고 $q_{-1}, q_0, q_1, q_2, q_3 = 0, 1, 2, 5, 12$입니다(예를 들어 $q_3 = 2 \cdot 5 + 2 = 12$). (3)에 의해 값은 $\dfrac{5}{12}$이고, 수렴분수는 $0, \tfrac{1}{2}, \tfrac{2}{5}, \tfrac{5}{12}$입니다. 뒤에서부터 계산해도 $[2; 2] = \tfrac{5}{2}$, $[2; 2, 2] = \tfrac{12}{5}$, $[0; 2, 2, 2] = \tfrac{5}{12}$입니다.
:::

:::check[양수 $t$에 대하여 $[1; 2, t]$를 $t$의 식으로 쓰면?]
$[1; 2]$의 $p_0 = 1$, $q_0 = 1$, $p_1 = 2 \cdot 1 + 1 = 3$, $q_1 = 2$이므로 (4)의 (i)에 의해 $[1; 2, t] = \dfrac{3t + 1}{2t + 1}$입니다. $t = 1$을 넣으면 $\tfrac{4}{3}$이고, 이것은 [[finite-continued-fraction|유한 연분수]]의 (3)의 (iii)에 의해 $[1; 3] = 1 + \tfrac{1}{3}$과 같습니다.
:::
