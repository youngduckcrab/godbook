---
title: 형식적 멱급수의 계수별 극한
title_en: Coefficientwise Limits of Formal Power Series
aliases: [계수별 극한, 계수별 수렴, 계수마다 멈추는 극한, 계수를 옮긴 멱급수, coefficientwise limit, coefficientwise convergence, coefficientwise stabilization]
kind: definition
field: ring-theory
msc: ["13F25", "05A15"]
level: undergrad
summary: "형식적 멱급수의 열이 계수별로 수렴한다는 것을 차수마다 계수가 어느 번호부터 일정하다는 것으로 정의한다. 극한이 하나뿐이고 합, 곱, 역원, 계수에 준동형을 적용하는 일과 맞물린다는 것을 증명한다. 실수의 극한은 쓰지 않는다."
requires: [set, subset, function, mathematical-induction, prime-number, well-ordering-principle, recursion-theorem, ring, ring-examples, field, group-homomorphism, ring-homomorphism, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, formal-power-series, invertible-formal-power-series]
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.10 xⁿ-equivalence, Definition 3.10.1, p. 132, Theorem 3.10.3, pp. 133–134; 3.13 Limits of FPSs, Definition 3.13.1, pp. 182–183, Definition 3.13.3, Example 3.13.4, pp. 184–185, Remark 3.13.5, p. 185, Theorem 3.13.6, p. 185, Lemma 3.13.7, Proposition 3.13.8, p. 186, Corollary 3.13.9, Remark 3.13.10, Proposition 3.13.11, p. 187, Corollary 3.13.16, p. 189, p. 190"
    checked: original
    note: "출처는 환의 원소의 열이 어느 번호부터 일정한 것을 'stabilizes', 멱급수의 열의 모든 계수가 그런 것을 'coefficientwise stabilizes' 라 하고 lim 으로 쓴다(Definition 3.13.1, 3.13.3). 이 항목의 '계수별로 수렴한다'는 같은 정의이다. Remark 3.13.5 는 이것이 계수의 환에 이산위상을 준 곱위상에서의 수렴이라고 적는다. 이 항목은 위상을 쓰지 않는다. (1)에서 극한이 하나뿐이라는 것은 Definition 3.13.3 이 이어서 적고, (1)의 판정은 Theorem 3.13.6, (2)는 Lemma 3.13.7, (3)의 (i)처럼 앞의 유한 개가 극한에 영향을 주지 않는다는 것은 190쪽의 첫 문단, (4)의 합과 곱은 Proposition 3.13.8, (5)는 Proposition 3.13.11, (7)은 Corollary 3.13.16 에 해당한다. 출처는 N차까지 계수가 같다는 관계를 3.10절에서 기호로 두고(Definition 3.10.1) 증명에 쓰지만, 이 항목은 '계수가 N차까지 같다'는 문장으로 쓴다. 출처의 계수환 K 는 가환환이고 이 항목의 R 은 단위원이 0 과 다른 가환환이다. 반례 '실수의 극한으로는 수렴하는 상수급수의 열'은 출처 183쪽의 5/i 와 Example 3.13.4 (b)의 x/i 와 같은 발상이고, 반례 '1 + q/k 의 k제곱'은 Example 3.13.4 (d)의 (1 + x/n)ⁿ 과 같은 예이다. 예시 '거듭제곱의 열'은 Example 3.13.4 (a)와 같은 예이다. 인수 1 + q^k 를 차례로 곱한 열의 계수가 어느 번호부터 바뀌지 않는다는 것은 Example 3.13.4 (c)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻, 따라서 $1 \ne 0$)이라 하자. [[formal-power-series|형식적 멱급수환]]의 $R[[X]]$에서 부정원의 글자를 $X$ 대신 $q$로 쓴 것이 $R[[{q}]]$이다. 계수 $\operatorname{coef}_n$, 영급수, 부분환 $R[q]$, 읽는 약속, 이름 $\sum_{n \ge 0} a_n q^n$, 잘라 낸 다항식, $\mathbb{Z}_{\ge 0}$은 모두 그 항목의 것이다. $f, g \in R[[{q}]]$이고 $N$이 정수일 때, $0 \le n \le N$인 모든 정수 $n$에서 $\operatorname{coef}_n(f) = \operatorname{coef}_n(g)$이면 $f$와 $g$의 **계수가 $N$차까지 같다**고 한다($N < 0$이면 조건이 없다).

**계수별 극한.** $m$이 정수이고 $m$ 이상인 정수 $k$마다 $f_k \in R[[{q}]]$가 정해져 있다고 하자. 이것을 열 $(f_k)$라 한다($m = 0$이나 $m = 1$인 경우가 많다). $f \in R[[{q}]]$라 하자. $(f_k)$가 $f$로 **계수별로 수렴한다**(converges coefficientwise)는 것은, $0$ 이상인 모든 정수 $n$에 대하여 $m$ 이상인 정수 $K$가 있어 $k \ge K$인 모든 정수 $k$에서 $\operatorname{coef}_n(f_k) = \operatorname{coef}_n(f)$라는 것이다. 아래 (1)에 의해 이런 $f$는 많아야 하나이다. 이 $f$를 $(f_k)$의 **계수별 극한**(coefficientwise limit)이라 하고
$$
\lim_{k \to \infty} f_k = f
$$
로 쓴다. 이 기호는 이 뜻의 극한이 있을 때에만 쓴다. $R = \mathbb{R}$이어도 실수열의 극한과는 다른 정의이다.

**계수를 옮긴 멱급수.** $S$도 단위원을 갖는 가환환이고 $\varphi : (R, +) \to (S, +)$가 덧셈군의 [[group-homomorphism|군 준동형]]이라 하자. $f \in R[[{q}]]$에 대하여 $f^{\varphi}$는 $0$ 이상인 모든 정수 $n$에서 $\operatorname{coef}_n(f^{\varphi}) = \varphi(\operatorname{coef}_n(f))$인 $S[[{q}]]$의 원소이고, $f$의 계수를 $\varphi$로 **옮긴 멱급수**라 한다.

다음이 성립한다. (1)–(7)에서 $(f_k)$, $(g_k)$, $(h_k)$는 $m$ 이상인 정수 $k$에서 정해진 $R[[{q}]]$의 원소의 열이고 $f, g \in R[[{q}]]$이다.

1. (유일성과 존재의 판정) $(f_k)$의 계수별 극한은 많아야 하나이다. 계수별 극한이 있는 것은 정확히, $0$ 이상인 모든 정수 $n$에 대하여 $a \in R$와 정수 $K \ge m$이 있어 $k \ge K$이면 $\operatorname{coef}_n(f_k) = a$일 때이다.
2. (한꺼번에 고른 번호) $(f_k)$가 $f$로 계수별로 수렴하는 것은 정확히, $0$ 이상인 모든 정수 $N$에 대하여 정수 $K \ge m$이 있어 $k \ge K$인 모든 $k$에서 $f_k$와 $f$의 계수가 $N$차까지 같을 때이다.
3. (열을 바꾸기) $\lim_{k \to \infty} f_k = f$라 하자.
   - (i) 정수 $m' \ge m$에 대하여 $k \ge m'$인 $f_k$만의 열도 $f$로 계수별로 수렴한다. 어떤 $m'$에 대하여 $k \ge m'$인 모든 $k$에서 $g_k = f_k$이면 $\lim_{k \to \infty} g_k = f$이다. 모든 $k$에서 $f_k = g$이면 $f = g$이다.
   - (ii) $m$ 이상인 정수 $k$마다 정수 $e_k \ge k$가 정해져 있으면 $\lim_{k \to \infty} f_{e_k} = f$이다.
4. (합과 곱) $\lim_{k \to \infty} f_k = f$, $\lim_{k \to \infty} g_k = g$이면
   $$
   \begin{aligned}
   \lim_{k \to \infty} (f_k + g_k) &= f + g, \\
   \lim_{k \to \infty} (f_k - g_k) &= f - g, \\
   \lim_{k \to \infty} f_k g_k &= fg
   \end{aligned}
   $$
   이다. 특히 $h \in R[[{q}]]$이면 $\lim_{k \to \infty} h f_k = hf$이고, $0$ 이상인 정수 $j$에 대하여 $\lim_{k \to \infty} f_k^{\,j} = f^j$이다.
5. (역원) $\lim_{k \to \infty} f_k = f$이고 모든 $f_k$가 $R[[{q}]]$의 [[field|가역원]]이면 $f$도 가역원이고 $\lim_{k \to \infty} f_k^{-1} = f^{-1}$이다.
6. ($0$으로 가는 열) $m$ 이상인 정수 $k$마다 $0 \le n < k$인 모든 정수 $n$에서 $\operatorname{coef}_n(f_k) = 0$이면 $\lim_{k \to \infty} f_k = 0$이다. 또 $\lim_{k \to \infty} f_k = 0$이면, 열 $(h_k)$가 계수별로 수렴하지 않더라도 $\lim_{k \to \infty} h_k f_k = 0$이다.
7. (다항식의 극한) $f$를 $k$차까지 잘라 낸 다항식을 $p_k$($k \ge 0$)라 하면 $\lim_{k \to \infty} p_k = f$이다.
8. (계수 옮기기) $\varphi : (R, +) \to (S, +)$가 군 준동형이라 하자.
   - (i) $f$에 $f^{\varphi}$를 대응시키는 함수 $R[[{q}]] \to S[[{q}]]$는 덧셈군의 군 준동형이다. $\varphi$가 단사이면 이 함수도 단사이다.
   - (ii) $\varphi$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 이 함수는 $1$을 $1$로 보내는 환 준동형이고, $c \in R$를 $\varphi(c)$로, $q$를 $q$로 보낸다. $R[q]$의 원소 $f$에서 $f^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 옮긴 다항식 $f^{\varphi}$와 같다. $f$가 가역원이면 $f^{\varphi}$도 가역원이고 $(f^{-1})^{\varphi} = (f^{\varphi})^{-1}$이다.
   - (iii) $\lim_{k \to \infty} f_k = f$이면 $\lim_{k \to \infty} f_k^{\varphi} = f^{\varphi}$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$ (in the sense of the entry on rings, so $1 \ne 0$). $R[[{q}]]$ is the ring $R[[X]]$ of the entry on formal power series, with the indeterminate written $q$ instead of $X$. The coefficients $\operatorname{coef}_n$, the zero series, the subring $R[q]$, the reading convention, the name $\sum_{n \ge 0} a_n q^n$, truncations and $\mathbb{Z}_{\ge 0}$ are all as in that entry. For $f, g \in R[[{q}]]$ and an integer $N$, we say that the **coefficients of $f$ and $g$ agree up to degree $N$** if $\operatorname{coef}_n(f) = \operatorname{coef}_n(g)$ for all integers $n$ with $0 \le n \le N$ (no condition if $N < 0$).

**Coefficientwise limits.** Let $m$ be an integer and let $f_k \in R[[{q}]]$ be given for every integer $k \ge m$. We call this a sequence $(f_k)$ (often $m = 0$ or $m = 1$). Let $f \in R[[{q}]]$. The sequence $(f_k)$ **converges coefficientwise** to $f$ if for every integer $n \ge 0$ there is an integer $K \ge m$ with $\operatorname{coef}_n(f_k) = \operatorname{coef}_n(f)$ for all integers $k \ge K$. By (1) below there is at most one such $f$. It is called the **coefficientwise limit** of $(f_k)$ and written
$$
\lim_{k \to \infty} f_k = f.
$$
The symbol is used only when the limit exists in this sense. Even for $R = \mathbb{R}$ this definition differs from the limit of a sequence of real numbers.

**Transported series.** Let $S$ also be a commutative ring with unity and $\varphi : (R, +) \to (S, +)$ a homomorphism of additive groups. For $f \in R[[{q}]]$, $f^{\varphi}$ is the element of $S[[{q}]]$ with $\operatorname{coef}_n(f^{\varphi}) = \varphi(\operatorname{coef}_n(f))$ for every integer $n \ge 0$; it is called the series obtained from $f$ by **transporting its coefficients along $\varphi$**.

The following hold. In (1)–(7), $(f_k)$, $(g_k)$, $(h_k)$ are sequences of elements of $R[[{q}]]$ given for integers $k \ge m$, and $f, g \in R[[{q}]]$.

1. (Uniqueness and existence) $(f_k)$ has at most one coefficientwise limit. It has one exactly when for every integer $n \ge 0$ there are $a \in R$ and an integer $K \ge m$ with $\operatorname{coef}_n(f_k) = a$ for all $k \ge K$.
2. (One index for many coefficients) $(f_k)$ converges coefficientwise to $f$ exactly when for every integer $N \ge 0$ there is an integer $K \ge m$ such that for all $k \ge K$ the coefficients of $f_k$ and $f$ agree up to degree $N$.
3. (Changing the sequence) Let $\lim_{k \to \infty} f_k = f$.
   - (i) For an integer $m' \ge m$, the sequence of the $f_k$ with $k \ge m'$ also converges coefficientwise to $f$. If for some $m'$ we have $g_k = f_k$ for all $k \ge m'$, then $\lim_{k \to \infty} g_k = f$. If $f_k = g$ for all $k$, then $f = g$.
   - (ii) If an integer $e_k \ge k$ is given for every integer $k \ge m$, then $\lim_{k \to \infty} f_{e_k} = f$.
4. (Sums and products) If $\lim_{k \to \infty} f_k = f$ and $\lim_{k \to \infty} g_k = g$, then
   $$
   \begin{aligned}
   \lim_{k \to \infty} (f_k + g_k) &= f + g, \\
   \lim_{k \to \infty} (f_k - g_k) &= f - g, \\
   \lim_{k \to \infty} f_k g_k &= fg.
   \end{aligned}
   $$
   In particular $\lim_{k \to \infty} h f_k = hf$ for $h \in R[[{q}]]$, and $\lim_{k \to \infty} f_k^{\,j} = f^j$ for every integer $j \ge 0$.
5. (Inverses) If $\lim_{k \to \infty} f_k = f$ and every $f_k$ is a unit of $R[[{q}]]$, then $f$ is a unit and $\lim_{k \to \infty} f_k^{-1} = f^{-1}$.
6. (Sequences tending to $0$) If for every integer $k \ge m$ we have $\operatorname{coef}_n(f_k) = 0$ for all integers $n$ with $0 \le n < k$, then $\lim_{k \to \infty} f_k = 0$. Moreover, if $\lim_{k \to \infty} f_k = 0$, then $\lim_{k \to \infty} h_k f_k = 0$ even if $(h_k)$ does not converge coefficientwise.
7. (Limits of polynomials) If $p_k$ ($k \ge 0$) is the truncation of $f$ at degree $k$, then $\lim_{k \to \infty} p_k = f$.
8. (Transporting coefficients) Let $\varphi : (R, +) \to (S, +)$ be a group homomorphism.
   - (i) The function $R[[{q}]] \to S[[{q}]]$ sending $f$ to $f^{\varphi}$ is a homomorphism of additive groups. If $\varphi$ is injective, so is this function.
   - (ii) If $\varphi$ is a ring homomorphism with $\varphi(1) = 1$, this function is a ring homomorphism sending $1$ to $1$, sending $c \in R$ to $\varphi(c)$ and $q$ to $q$. For $f$ in $R[q]$, $f^{\varphi}$ is the transported polynomial $f^{\varphi}$ of the entry on evaluation homomorphisms. If $f$ is a unit, then so is $f^{\varphi}$, and $(f^{-1})^{\varphi} = (f^{\varphi})^{-1}$.
   - (iii) If $\lim_{k \to \infty} f_k = f$, then $\lim_{k \to \infty} f_k^{\varphi} = f^{\varphi}$.
:::

## 직관

$(1 + q)(1 + q^2)(1 + q^3) \cdots$처럼 인수가 끝없이 이어지는 곱을 앞에서부터 계산해 봅시다. $1 + q^{10}$을 곱해도 $9$차까지의 계수는 바뀌지 않고, 그 뒤의 인수도 마찬가지입니다. 그래서 $9$차까지의 계수는 처음 아홉 인수를 곱하면 이미 정해집니다. 차수마다 "이제 더 바뀌지 않는 때"가 있으면 그 값을 모아 형식적 멱급수 하나를 얻는데, 이것이 계수별 극한입니다.

형식적 멱급수를 칸이 끝없이 이어진 장부로 보면, 계수별로 수렴한다는 것은 칸마다 숫자가 언젠가부터 더는 고쳐지지 않는다는 뜻입니다. 모든 칸이 한꺼번에 멈출 필요는 없습니다. 앞쪽 칸이 먼저 멈추고 뒤쪽 칸은 나중에 멈춰도 됩니다. (2)는 처음 $N + 1$개의 칸처럼 유한 개의 칸이면 모두 멈추는 때를 하나로 잡을 수 있다는 말입니다.

"점점 가까워진다"는 말은 이 정의에 없습니다. 계수가 $1, \frac12, \frac13, \dots$으로 계속 바뀌면 멈추지 않으므로 계수별로 수렴하지 않습니다. 대신 이 정의는 크기를 잴 수 없는 환, 이를테면 $\mathbb{Z}_7$이나 다항식환을 계수로 쓸 때에도 그대로 통합니다.

곱과 역원이 극한과 맞물리는 까닭은 $n$차 계수가 앞의 유한 개 계수만으로 계산되기 때문입니다. $fg$의 $n$차 계수와 $f^{-1}$의 $n$차 계수는 $n$차까지의 계수만 알면 정해지므로, 그 계수들이 멈추면 계산 결과도 멈춥니다.

## 증명

:::idea
모든 것을 "$N$차까지 같다"로 바꾼다. 합, 곱, 역원의 $N$차까지의 계수는 재료의 $N$차까지의 계수로 정해지므로, (2)로 번호 하나를 잡으면 나머지는 [[formal-power-series|형식적 멱급수환]]과 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 진술이다.
:::

:::hint
(2)의 어려운 쪽은 $N$에 대한 귀납법으로 보인다. $N - 1$차까지 통하는 번호와 $N$차 계수에 통하는 번호 가운데 큰 것을 쓰면 된다.
:::

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8)을 쓴다. "멱급수환의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n)이다.

**1의 증명.** $f$와 $g$가 둘 다 $(f_k)$의 계수별 극한이라 하고 $n \ge 0$이라 하자. $f$에 대한 번호 $K$와 $g$에 대한 번호 $K'$을 잡고 둘 가운데 작지 않은 것을 $k$라 하면 $\operatorname{coef}_n(f) = \operatorname{coef}_n(f_k) = \operatorname{coef}_n(g)$이다. $n$은 임의이므로 $f = g$이다.

계수별 극한 $f$가 있으면 $a = \operatorname{coef}_n(f)$가 판정의 조건을 만족한다. 거꾸로 판정의 조건이 성립한다고 하자. $n$을 고정하면 조건을 만족하는 $a$는 하나뿐이다. 두 원소 $a$, $a'$이 번호 $K$, $K'$과 함께 조건을 만족하면 $K$, $K'$ 이상인 $k$에서 $a = \operatorname{coef}_n(f_k) = a'$이기 때문이다. 이 하나뿐인 원소를 $a_n$이라 하면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $n$에 $a_n$을 대응시키는 함수가 있고, 멱급수환의 (5)의 (i)의 $f = \sum_{n \ge 0} a_n q^n$이 $(f_k)$의 계수별 극한이다.

**2의 증명.** 오른쪽 조건이 성립하면, $n \ge 0$에 대하여 $N = n$일 때의 $K$가 정의의 번호가 된다. 거꾸로 $(f_k)$가 $f$로 계수별로 수렴한다고 하고 $N$에 대한 귀납법(시작점 $0$, [[mathematical-induction|수학적 귀납법]])으로 보인다. $N = 0$이면 정의에서 $n = 0$일 때의 번호를 쓴다. $N$에서 번호 $K$가 있다고 하고 정의에서 $n = N + 1$일 때의 번호를 $K'$이라 하면, $K$와 $K'$ 가운데 작지 않은 것 이상인 $k$에서 $f_k$와 $f$의 계수가 $N + 1$차까지 같다.

**3의 증명.** (i) 정의의 번호 $K$ 대신 $K$와 $m'$ 가운데 작지 않은 것을 쓰면 첫째와 둘째 문장을 얻는다. 셋째 문장은 상수열이 $g$로 계수별로 수렴한다는 것과 (1)에서 나온다. (ii) $k \ge K$이면 $e_k \ge k \ge K$이므로 $\operatorname{coef}_n(f_{e_k}) = \operatorname{coef}_n(f)$이다.

**4의 증명.** $N \ge 0$이라 하자. (2)를 두 열에 쓰고 두 번호 가운데 작지 않은 것을 $K$라 하면, $k \ge K$일 때 $f_k$와 $f$, $g_k$와 $g$의 계수가 각각 $N$차까지 같다. 멱급수환의 (2)에 의해 $f_k \pm g_k$와 $f \pm g$의 계수는 $N$차까지 같다. 멱급수환의 (5)의 (iii)에 의해 $f_k g_k$와 $f g_k$의 계수가 $N$차까지 같고, 곱셈의 교환법칙과 같은 진술에 의해 $f g_k$와 $fg$의 계수도 $N$차까지 같다. 따라서 (2)에 의해 세 등식이 성립한다. 상수열 $h$는 $h$로 계수별로 수렴하므로 $\lim_{k \to \infty} h f_k = hf$이다. 거듭제곱은 $j$에 대한 귀납법으로 보인다. $j = 0$이면 모든 항이 $1$이고, $f_k^{\,j+1} = f_k^{\,j} f_k$([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i))이므로 곱의 경우에서 나온다.

**5의 증명.** 정의에서 $n = 0$일 때의 번호 $K$를 잡으면 $\operatorname{coef}_0(f) = \operatorname{coef}_0(f_K)$이고, $f_K$가 가역이므로 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 이것은 $R$의 가역원이다. 같은 진술에 의해 $f$는 가역원이다. $N \ge 0$이라 하고 (2)의 번호 $K$를 잡자. $k \ge K$이면 $f_k$와 $f$의 계수가 $N$차까지 같고, 같은 항목의 (2)에 의해 $n \le N$일 때 역원의 $n$차 계수는 $0$차부터 $n$차까지의 계수로 정해지므로 $f_k^{-1}$과 $f^{-1}$의 계수도 $N$차까지 같다. (2)에 의해 $\lim_{k \to \infty} f_k^{-1} = f^{-1}$이다.

**6의 증명.** $n \ge 0$이라 하자. $m$과 $n + 1$ 가운데 작지 않은 것을 $K$라 하면 $k \ge K$일 때 $n < k$이므로 $\operatorname{coef}_n(f_k) = 0$이다. 둘째 문장: $N \ge 0$이라 하고 (2)의 번호 $K$를 잡으면 $k \ge K$일 때 $f_k$와 영급수의 계수가 $N$차까지 같다. 멱급수환의 (5)의 (iii)에 의해 $h_k f_k$와 $h_k \cdot 0 = 0$의 계수도 $N$차까지 같으므로, (2)에 의해 $\lim_{k \to \infty} h_k f_k = 0$이다.

**7의 증명.** 멱급수환의 (5)의 (ii)에 의해 $p_k$와 $f$의 계수는 $k$차까지 같다. 따라서 $k \ge n$이면 $\operatorname{coef}_n(p_k) = \operatorname{coef}_n(f)$이다.

**8의 증명.** (i) 모든 $n$에서 $\varphi(\operatorname{coef}_n(f) + \operatorname{coef}_n(g)) = \varphi(\operatorname{coef}_n(f)) + \varphi(\operatorname{coef}_n(g))$이므로 $(f + g)^{\varphi} = f^{\varphi} + g^{\varphi}$이다. $\varphi$가 단사이고 $f^{\varphi} = g^{\varphi}$이면 모든 $n$에서 $\operatorname{coef}_n(f) = \operatorname{coef}_n(g)$이다.

(ii) [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 $\varphi$가 곱을 보존한다는 것에 의해
$$
\begin{aligned}
&\varphi\Bigl( \sum_{k=0}^{n} \operatorname{coef}_k(f) \operatorname{coef}_{n-k}(g) \Bigr) \\
&\quad = \sum_{k=0}^{n} \operatorname{coef}_k(f^{\varphi}) \operatorname{coef}_{n-k}(g^{\varphi})
\end{aligned}
$$
이므로 $(fg)^{\varphi} = f^{\varphi} g^{\varphi}$이다. $\varphi(0) = 0$이고 $\varphi(1) = 1$이므로 상수 $c$는 상수 $\varphi(c)$로, $q$는 $q$로 가고, 특히 $1$은 $1$로 간다. $f \in R[q]$이면 두 정의가 모두 계수마다 $\varphi$를 적용한 것이므로 같다(멱급수환의 (3)의 (i)). $f f^{-1} = 1$에 이 환 준동형을 적용하면 $f^{\varphi} (f^{-1})^{\varphi} = 1$이다.

(iii) $\operatorname{coef}_n(f_k) = \operatorname{coef}_n(f)$이면 $\operatorname{coef}_n(f_k^{\varphi}) = \operatorname{coef}_n(f^{\varphi})$이므로 정의의 번호 $K$를 그대로 쓴다.
:::

## 예시와 반례

:::example[거듭제곱의 열]
(6)에 의해 $\lim_{k \to \infty} q^k = 0$입니다. $q^k$는 $k$보다 낮은 차수의 계수가 모두 $0$이기 때문입니다. $h_k = 1 + q + \cdots + q^k$로 두어도 $\lim_{k \to \infty} h_k q^k = 0$입니다.
:::

:::example[유한한 등비합의 극한]
$k \ge 0$에서 $s_k = 1 + q + \cdots + q^k$는 모든 계수가 $1$인 급수 $\sum_{n \ge 0} q^n$을 $k$차까지 잘라 낸 다항식이므로, (7)에 의해 $\lim_{k \to \infty} s_k = \sum_{n \ge 0} q^n$입니다. 한편 $(1 - q)s_k = 1 - q^{k+1}$이고 (4)와 (6)에 의해 오른쪽의 계수별 극한은 $1$입니다. (4)에 의해 왼쪽의 계수별 극한은 $(1 - q)\sum_{n \ge 0} q^n$이므로, [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 등식 $(1 - q)\sum_{n \ge 0} q^n = 1$이 다시 나옵니다.
:::

:::example[법 3 으로 옮긴 급수]
정수 $c$에 $[c] \in \mathbb{Z}_3$을 대응시키는 [[ring-homomorphism|환 준동형]]을 $\varphi$라 합시다. $f = \sum_{n \ge 0} (n + 1) q^n$이면 $f^{\varphi}$의 계수는 차례로 $[1], [2], [0], [1], [2], [0], \dots$입니다. $f = ((1 - q)^2)^{-1}$이므로([[invertible-formal-power-series|형식적 멱급수의 역원]]의 (2)로 확인할 수 있습니다: $1 \cdot 1 = 1$, $2 - 2 = 0$이고 $n \ge 2$이면 $(n + 1) - 2n + (n - 1) = 0$) (8)의 (ii)에 의해 $\mathbb{Z}_3[[{q}]]$에서 $f^{\varphi}$는 $(1 - q)^2$의 역원입니다.
:::

:::counterexample[실수의 극한으로는 수렴하는 상수급수의 열]
$R = \mathbb{R}$이고 $k \ge 1$에서 $f_k$가 상수 $\frac{1}{k}$이라 합시다. 상수항 $\frac{1}{k}$은 $k$마다 달라 어느 번호부터도 일정하지 않으므로, (1)에 의해 $(f_k)$는 계수별로 수렴하지 않습니다. 실수열 $\bigl(\frac{1}{k}\bigr)$이 $0$으로 수렴한다는 것은 상관이 없습니다.
:::

:::counterexample[1 + q/k 의 k제곱]
$R = \mathbb{R}$이고 $k \ge 1$에서 $f_k = \bigl(1 + \frac{1}{k} q\bigr)^k$이라 합시다. $k$에 대한 귀납법으로 $(1 + cq)^k$의 $2$차 계수가 $\frac{k(k-1)}{2} c^2$임을 알 수 있으므로 $f_k$의 $2$차 계수는 $\frac{k - 1}{2k} = \frac12 - \frac{1}{2k}$입니다. 이 값은 $k$마다 다르므로 $(f_k)$는 계수별로 수렴하지 않습니다. $0$차와 $1$차 계수는 언제나 $1$입니다.
:::

## 확인 질문

:::check[$f_k = q^k + q$ ($k \ge 0$)의 계수별 극한은 무엇인가?]
$q$입니다. (6)과 (3)의 (i)에 의해 $\lim_{k \to \infty} q^k = 0$이고 상수열 $q$의 극한은 $q$이므로 (4)에 의해 합의 극한은 $q$입니다. $k = 0$일 때의 $1 + q$와 $k = 1$일 때의 $2q$는 극한에 영향을 주지 않습니다.
:::

:::check[(5)에서 $f$만 가역이라고 가정하면 $f_k$도 모두 가역인가?]
아닙니다. $f_0 = 0$이고 $k \ge 1$에서 $f_k = 1$이면 극한은 $1$이지만 $f_0$은 가역이 아닙니다. 다만 정의에서 $n = 0$일 때의 번호부터는 $f_k$의 상수항이 $f$의 상수항과 같으므로 가역입니다.
:::
