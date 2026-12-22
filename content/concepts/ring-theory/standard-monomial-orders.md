---
title: 사전식 순서와 차수 순서
title_en: Lexicographic and Graded Monomial Orders
aliases: [차수 사전식 순서, 차수 역사전식 순서, 무게를 먼저 보는 순서, lex order, degree-lexicographic order, deglex, grlex, degree reverse lexicographic order, degrevlex, grevlex, graded order, weight order]
kind: proposition
field: ring-theory
msc: ["13P10"]
level: undergrad
proof: full
summary: 사전식 순서, 차수 사전식 순서, 차수 역사전식 순서가 단항식 순서임을 증명한다. 무게를 먼저 비교하고 같을 때만 원래 순서를 보는 방법을 일반적으로 다루고, 차수를 먼저 보는 순서에서는 각 지수 벡터보다 작은 것이 유한 개뿐이라는 것과, 세 순서가 변수의 개수에 따라 언제 같고 언제 다른지를 보인다.
requires: [set, subset, function, injective-surjective-bijective, well-ordering-principle, finite-set, subset-of-finite-set, image-of-finite-set, natural-numbers-are-infinite, partial-order, lexicographic-and-ordered-sum, finite-sums-in-a-ring, exponent-vectors, monomial-order]
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Example 1.3, Definition 1.4, Remark 1.5 (p.6)"
    checked: original
    note: "출처는 사전식 순서(Lex), 차수 사전식 순서(DegLex), 차수 역사전식 순서(DegRevLex)를 지수의 차 α − β 의 0 이 아닌 첫 성분의 부호로 정하고, 이것들이 'term order' 라는 것은 증명하지 않는다. 사전식은 왼쪽에서, 차수 역사전식은 오른쪽에서 처음 나오는 0 이 아닌 성분을 보며, 뒤의 것은 그 성분이 음수인 쪽을 크게 본다. 이 항목의 정의와 같은 순서이다. Definition 1.4 는 차수가 작은 단항식이 언제나 작은 순서를 'degree compatible' 이라 하고, DegLex 와 DegRevLex 는 그렇고 Lex 는 그렇지 않다고 적는다. 이 항목의 차수 순서가 이것이다. Remark 1.5 는 세 변수의 Lex 에서 xy 보다 작은 z 의 거듭제곱이 무한히 많다고 적는다. (5)의 (ii)와 같은 현상이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.2 The deg-lex order, Definition 6.2.6 (p.487), Proposition 6.2.7 (a)–(d) (pp.487–488); 6.3.3 Monomial orders, Definition 6.3.16 과 그 뒤의 문단 (p.505)"
    checked: original
    note: "출처는 차수 사전식 순서와 사전식 순서를 이 항목과 같게 정의한다. Proposition 6.2.7 은 차수 사전식 순서에 대하여 전순서일 것 (a), 곱을 지킬 것 (b), 1 이 가장 작을 것 (c), 주어진 단항식보다 작은 단항식이 유한 개일 것 (d)를 진술하고, 이 네 가지의 증명은 독자에게 맡긴다('LTTR'). p.505 는 (d)가 변수가 둘 이상인 사전식 순서에서 깨진다고 적고, x₁ 이 x₂ 의 모든 거듭제곱보다 크다는 것을 까닭으로 든다. (5)의 (ii)의 증명이 드는 원소가 이것이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, Definition 2.13 뒤의 목록 (p.27), Example 2.14 (p.28)"
    checked: original
    note: "출처는 lex, grlex, grevlex 와 변수를 여러 묶음으로 나누어 묶음마다 차례로 비교하는 'block order' 를 말로 정한다. 이름 grlex, grevlex 는 이 항목의 차수 사전식, 차수 역사전식이다. Example 2.14 는 세 변수의 차수 2 이하의 단항식을 네 순서로 늘어놓고, grlex 와 grevlex 의 차이로 xz 와 y² 의 비교를 든다. (6)의 (iii)의 증명이 비교하는 두 지수 벡터를 n = 3 에서 보면 같은 두 단항식이다."
  - ref: guo-et-al-groebner-lean
    loc: "2절, Definition 2 (Lexicographic Order) (p.3)"
    checked: original
    note: "출처는 사전식 순서를 처음으로 다른 자리에서의 비교로 정하며, 변수의 첨자 집합이 무한집합인 경우도 허락한다. 첨자의 순서를 σ 위에 따로 주므로 어느 자리를 먼저 보는지는 그 순서로 정해진다."
  - ref: li-groebner-solvable-polynomial-algebras
    loc: "1.1절, Definition 1.1.1 뒤의 문단과 1.1.2. Definition (pp.3–4)"
    checked: original
    note: "출처는 자연수의 n중쌍 (m₁, …, m_n) 으로 단항식의 무게 붙은 차수 m₁α₁ + ⋯ + m_nα_n 을 정하고, 모든 m_i 가 양수일 때 작은 단항식의 무게 붙은 차수가 큰 단항식의 것 이하인 단항식 순서를 'graded monomial ordering' 이라 한다. (3)의 순서는 무게의 성분이 모두 양수이면 이 뜻의 예이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/Data/Finsupp/MonomialOrder.lean:188–215 (MonomialOrder.lex 와 예); Mathlib/Data/Finsupp/MonomialOrder/DegLex.lean:102–145 (DegLex.lt_def, lt_iff, le_iff), 199–217 (degLex)"
    checked: original
    note: "출처는 사전식 순서와 차수 사전식 순서를 단항식 순서로 형식화한다. 차수 사전식은 차수를 먼저 비교하고 같으면 사전식으로 비교하는 꼴이다. 사전식 순서의 예로 든 X 1 < X 0 은 (1)의 둘째 문장의 한 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이다. $\mathbb{Z}_{\ge 0}^n$, 합, $\mathbf{0}$, 단위 지수 $\mathbf{u}_k$, 전체 차수 $|\alpha|$는 [[exponent-vectors|지수 벡터]]의 것이고, 단항식 순서와 조건 (가), (나)는 [[monomial-order|단항식 순서]]의 것이다. $\alpha \ne \beta$이면 $\{k \in \{1, \dots, n\} : \alpha_k \ne \beta_k\}$는 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]의 3번과 4번에 의해 최소 원소와 최대 원소를 갖는다. 이것을 각각 $\alpha$와 $\beta$가 **처음으로 다른 자리**, **마지막으로 다른 자리**라 한다. $\mathbb{Z}_{\ge 0}^n$ 위의 관계를 다음과 같이 정한다. 어느 경우에나 $\preceq$는 "$\prec$이거나 같다"이다.

- **사전식 순서**(lexicographic order) $\preceq_{\mathrm{lex}}$: $\alpha \prec_{\mathrm{lex}} \beta$인 것은 정확히 $\alpha \ne \beta$이고, 처음으로 다른 자리 $p$에서 $\alpha_p < \beta_p$일 때이다.
- $\preceq_{\mathrm{rev}}$: $\alpha \prec_{\mathrm{rev}} \beta$인 것은 정확히 $\alpha \ne \beta$이고, 마지막으로 다른 자리 $q$에서 $\alpha_q > \beta_q$일 때이다.
- (**무게를 먼저 보는 순서**) $w \in \mathbb{Z}_{\ge 0}^n$일 때 $|\alpha|_w = \sum_{k=1}^{n} w_k \alpha_k$로 쓰고 $\alpha$의 **무게**(weight)라 한다. 합은 $(\mathbb{Z}, +)$에서의 [[finite-sums-in-a-ring|유한 합]]이다. $\preceq$가 $\mathbb{Z}_{\ge 0}^n$ 위의 전순서일 때 $\alpha \prec^{w} \beta$인 것은 정확히 "$|\alpha|_w < |\beta|_w$이거나, $|\alpha|_w = |\beta|_w$이고 $\alpha \prec \beta$"일 때이다.
- $w$의 성분이 모두 $1$이면 $|\alpha|_w = |\alpha|$이다. 이 무게를 $\preceq_{\mathrm{lex}}$와 $\preceq_{\mathrm{rev}}$보다 먼저 보는 순서를 각각 **차수 사전식 순서**(degree-lexicographic order) $\preceq_{\mathrm{dlex}}$, **차수 역사전식 순서**(degree reverse lexicographic order) $\preceq_{\mathrm{drl}}$이라 한다.

단항식 순서 $\preceq$가 **차수 순서**(degree-compatible order)인 것은 정확히 $|\alpha| < |\beta|$인 모든 $\alpha$, $\beta$에 대하여 $\alpha \prec \beta$일 때이다. 다음이 성립한다.

1. (사전식 순서) $\preceq_{\mathrm{lex}}$는 단항식 순서이다. $1 \le i < j \le n$이면 $\mathbf{u}_j \prec_{\mathrm{lex}} \mathbf{u}_i$이다. $0 \le k \le n$인 정수 $k$에 대하여, $\beta$의 처음 $k$개의 성분이 모두 $0$이고 $\alpha \preceq_{\mathrm{lex}} \beta$이면 $\alpha$의 처음 $k$개의 성분도 모두 $0$이다.
2. (단항식 순서가 아닌 $\preceq_{\mathrm{rev}}$) $\preceq_{\mathrm{rev}}$는 (나)를 만족하는 전순서이다. $n \ge 1$이면 $\mathbf{u}_1 \prec_{\mathrm{rev}} \mathbf{0}$이므로 $\preceq_{\mathrm{rev}}$는 단항식 순서가 아니다.
3. (무게) $w \in \mathbb{Z}_{\ge 0}^n$이고 $\preceq$가 (나)를 만족하는 전순서이면 $\preceq^{w}$도 (나)를 만족하는 전순서이다. $\preceq$가 단항식 순서이거나 $w$의 모든 성분이 $1$ 이상이면 $\preceq^{w}$는 단항식 순서이다. 또 $\alpha \preceq^{w} \beta$이면 $|\alpha|_w \le |\beta|_w$이다.
4. (차수 순서) $\preceq_{\mathrm{dlex}}$와 $\preceq_{\mathrm{drl}}$은 단항식 순서이고 차수 순서이다. $1 \le i < j \le n$이면 $\mathbf{u}_j \prec_{\mathrm{dlex}} \mathbf{u}_i$이고 $\mathbf{u}_j \prec_{\mathrm{drl}} \mathbf{u}_i$이다.
5. (아래에 있는 것의 개수)
   - (i) $\preceq$가 차수 순서이면 모든 $\alpha$에 대하여 $\{\beta : \beta \preceq \alpha\}$는 유한집합이고, 그 원소는 모두 $|\beta| \le |\alpha|$이다.
   - (ii) $n \ge 2$이면 $\{\beta : \beta \prec_{\mathrm{lex}} \mathbf{u}_1\}$은 무한집합이다. 따라서 $\preceq_{\mathrm{lex}}$는 차수 순서가 아니다.
6. (세 순서의 비교)
   - (i) $n \le 1$이면 $\preceq_{\mathrm{lex}}$, $\preceq_{\mathrm{dlex}}$, $\preceq_{\mathrm{drl}}$은 모두 성분별 순서 $\le$와 같다.
   - (ii) $n \ge 2$이면 $\preceq_{\mathrm{lex}}$는 $\preceq_{\mathrm{dlex}}$와도 $\preceq_{\mathrm{drl}}$과도 다르다. $n = 2$이면 $\preceq_{\mathrm{dlex}}$와 $\preceq_{\mathrm{drl}}$은 같다.
   - (iii) $n \ge 3$이면 $\preceq_{\mathrm{dlex}}$와 $\preceq_{\mathrm{drl}}$은 다르다.
7. (곱집합의 사전식 순서) $n = 2$이면, $\alpha \preceq_{\mathrm{lex}} \beta$인 것은 정확히 두 순서쌍 $(\alpha_1, \alpha_2)$, $(\beta_1, \beta_2)$에 대하여 $(\mathbb{Z}_{\ge 0}, \le)$ 두 개의 곱 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ 위의 [[lexicographic-and-ordered-sum|사전식 순서]]로 $(\alpha_1, \alpha_2)$가 $(\beta_1, \beta_2)$ 이하일 때이다.
:::

:::english
Let $n \ge 0$ be an integer. $\mathbb{Z}_{\ge 0}^n$, sums, $\mathbf{0}$, the unit exponents $\mathbf{u}_k$ and the total degree $|\alpha|$ are those of the entry on exponent vectors; monomial orders and the conditions (A), (B) are those of the entry on monomial orders. If $\alpha \ne \beta$, then $\{k \in \{1, \dots, n\} : \alpha_k \ne \beta_k\}$ is nonempty, so by items 3 and 4 of the well-ordering principle it has a least and a greatest element; we call them the **first** and the **last place where $\alpha$ and $\beta$ differ**. Define relations on $\mathbb{Z}_{\ge 0}^n$ as follows; in every case $\preceq$ means "$\prec$ or equal".

- The **lexicographic order** $\preceq_{\mathrm{lex}}$: $\alpha \prec_{\mathrm{lex}} \beta$ exactly when $\alpha \ne \beta$ and $\alpha_p < \beta_p$ at the first place $p$ where they differ.
- $\preceq_{\mathrm{rev}}$: $\alpha \prec_{\mathrm{rev}} \beta$ exactly when $\alpha \ne \beta$ and $\alpha_q > \beta_q$ at the last place $q$ where they differ.
- (**Orders comparing weights first**) For $w \in \mathbb{Z}_{\ge 0}^n$, write $|\alpha|_w = \sum_{k=1}^{n} w_k \alpha_k$, the **weight** of $\alpha$; the sum is a finite sum in $(\mathbb{Z}, +)$. For a total order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$, $\alpha \prec^{w} \beta$ exactly when "$|\alpha|_w < |\beta|_w$, or $|\alpha|_w = |\beta|_w$ and $\alpha \prec \beta$".
- If all components of $w$ are $1$, then $|\alpha|_w = |\alpha|$. The orders comparing this weight before $\preceq_{\mathrm{lex}}$ and $\preceq_{\mathrm{rev}}$ are called the **degree-lexicographic order** $\preceq_{\mathrm{dlex}}$ and the **degree reverse lexicographic order** $\preceq_{\mathrm{drl}}$, respectively.

A monomial order $\preceq$ is **degree-compatible** if and only if $\alpha \prec \beta$ for all $\alpha$, $\beta$ with $|\alpha| < |\beta|$. Then:

1. (Lexicographic order) $\preceq_{\mathrm{lex}}$ is a monomial order. If $1 \le i < j \le n$, then $\mathbf{u}_j \prec_{\mathrm{lex}} \mathbf{u}_i$. For an integer $k$ with $0 \le k \le n$, if the first $k$ components of $\beta$ are all $0$ and $\alpha \preceq_{\mathrm{lex}} \beta$, then the first $k$ components of $\alpha$ are all $0$.
2. ($\preceq_{\mathrm{rev}}$ is not a monomial order) $\preceq_{\mathrm{rev}}$ is a total order satisfying (B). If $n \ge 1$, then $\mathbf{u}_1 \prec_{\mathrm{rev}} \mathbf{0}$, so $\preceq_{\mathrm{rev}}$ is not a monomial order.
3. (Weights) If $w \in \mathbb{Z}_{\ge 0}^n$ and $\preceq$ is a total order satisfying (B), then $\preceq^{w}$ is also a total order satisfying (B). If $\preceq$ is a monomial order or every component of $w$ is at least $1$, then $\preceq^{w}$ is a monomial order. Moreover, $\alpha \preceq^{w} \beta$ implies $|\alpha|_w \le |\beta|_w$.
4. (Degree-compatible orders) $\preceq_{\mathrm{dlex}}$ and $\preceq_{\mathrm{drl}}$ are degree-compatible monomial orders. If $1 \le i < j \le n$, then $\mathbf{u}_j \prec_{\mathrm{dlex}} \mathbf{u}_i$ and $\mathbf{u}_j \prec_{\mathrm{drl}} \mathbf{u}_i$.
5. (How many lie below)
   - (i) If $\preceq$ is a degree-compatible order, then for every $\alpha$ the set $\{\beta : \beta \preceq \alpha\}$ is finite, and all its elements satisfy $|\beta| \le |\alpha|$.
   - (ii) If $n \ge 2$, then $\{\beta : \beta \prec_{\mathrm{lex}} \mathbf{u}_1\}$ is infinite. Hence $\preceq_{\mathrm{lex}}$ is not degree-compatible.
6. (Comparing the three orders)
   - (i) If $n \le 1$, then $\preceq_{\mathrm{lex}}$, $\preceq_{\mathrm{dlex}}$ and $\preceq_{\mathrm{drl}}$ all equal the componentwise order $\le$.
   - (ii) If $n \ge 2$, then $\preceq_{\mathrm{lex}}$ differs from both $\preceq_{\mathrm{dlex}}$ and $\preceq_{\mathrm{drl}}$. If $n = 2$, then $\preceq_{\mathrm{dlex}}$ and $\preceq_{\mathrm{drl}}$ are equal.
   - (iii) If $n \ge 3$, then $\preceq_{\mathrm{dlex}}$ and $\preceq_{\mathrm{drl}}$ are different.
7. (The lexicographic order on a product) If $n = 2$, then $\alpha \preceq_{\mathrm{lex}} \beta$ exactly when the ordered pair $(\alpha_1, \alpha_2)$ is less than or equal to $(\beta_1, \beta_2)$ in the lexicographic order on the product $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ of two copies of $(\mathbb{Z}_{\ge 0}, \le)$.
:::

## 직관

사전식 순서는 사전에서 낱말을 찾는 방법과 같습니다. 첫 글자부터 보다가 처음으로 다른 글자에서 앞뒤를 정하고, 그 뒤의 글자는 보지 않습니다. 단항식으로 말하면 $x$의 지수가 큰 쪽이 무조건 크고, 같을 때만 $y$의 지수를 봅니다. 그래서 $x$는 $y^{100}$보다도 큽니다.

차수 순서는 먼저 전체 차수를 봅니다. 전체 차수가 같은 단항식끼리는 따로 앞뒤를 정해야 하고, 그 방법이 두 가지입니다. 차수 사전식은 앞에서부터 보아 앞쪽 변수를 많이 가진 쪽을 크게 봅니다. 차수 역사전식은 뒤에서부터 보아 뒤쪽 변수를 많이 가진 쪽을 작게 봅니다. 변수가 둘이면 전체 차수가 같을 때 $x$가 많은 것과 $y$가 적은 것이 같은 말이어서 두 방법이 일치합니다. 변수가 셋이면 $xz$와 $y^2$에서 갈립니다. 앞에서 보면 $x$를 가진 $xz$가 크고, 뒤에서 보면 $z$를 가진 $xz$가 작습니다.

뒤에서부터 보는 규칙만으로는 단항식 순서가 되지 않습니다. 변수를 가진 것이 작다고 정했으므로 $x$가 $1$보다 작아지기 때문입니다((2)). 전체 차수를 먼저 보게 하면 이 문제가 사라집니다. (3)은 이것을 일반적으로 말합니다. 변수마다 $1$ 이상의 무게를 주고 무게의 합을 먼저 비교하면, 그다음 규칙은 (나)를 만족하는 전순서이기만 하면 됩니다. 무게 가운데 $0$이 있으면 무게가 같은 $\mathbf{0}$과 다른 벡터를 그다음 규칙이 비교해야 하므로, 그 규칙이 (가)도 만족하면 충분합니다.

## 증명

:::idea
두 벡터에 같은 벡터를 더해도 어느 자리에서 다른지와 그 자리의 대소가 바뀌지 않으므로 (나)는 정의에서 바로 나온다. 추이성은 두 비교에서 처음으로 다른 자리 가운데 더 앞의 것을 보면 된다. $\preceq_{\mathrm{rev}}$는 자리를 뒤집은 사전식 순서를 거꾸로 한 것이다.
:::

:::hint
$\alpha \prec_{\mathrm{lex}} \beta$, $\beta \prec_{\mathrm{lex}} \gamma$이고 처음으로 다른 자리가 각각 $p_1$, $p_2$이면, $m = \min\{p_1, p_2\}$에서 세 성분 $\alpha_m$, $\beta_m$, $\gamma_m$은 어떤 관계인가요?
:::

:::hint
$|\alpha|_w$는 $k$번째 성분이 $w_k\alpha_k$인 지수 벡터의 전체 차수입니다. 그러면 [[exponent-vectors|지수 벡터]]의 (4)를 그대로 쓸 수 있습니다.
:::

:::proof
아래에서 "지수 (4)"처럼 쓴 것은 [[exponent-vectors|지수 벡터]]의 번호이고, "순서 (2)"처럼 쓴 것은 [[partial-order|부분순서와 전순서]]의 번호이다. 순서 (2)에 의해, $\prec$가 엄격한 전순서임을 보이면 "$\prec$이거나 같다"인 $\preceq$가 전순서이고 그 엄격한 부분이 $\prec$이다. 또 $\alpha \prec \beta$일 때마다 $\alpha + \gamma \prec \beta + \gamma$이면, $\alpha = \beta$인 경우는 당연하므로 $\preceq$는 (나)를 만족한다.

**1의 증명.** $\alpha \prec_{\mathrm{lex}} \alpha$는 정의에 의해 성립하지 않는다. $\alpha \ne \beta$이면 $\alpha$와 $\beta$가 처음으로 다른 자리는 $\beta$와 $\alpha$가 처음으로 다른 자리와 같고, 그 자리 $p$에서 $\alpha_p < \beta_p$이거나 $\beta_p < \alpha_p$이다. 따라서 $\alpha \prec_{\mathrm{lex}} \beta$이거나 $\beta \prec_{\mathrm{lex}} \alpha$이다.

추이성을 보인다. $\alpha \prec_{\mathrm{lex}} \beta$, $\beta \prec_{\mathrm{lex}} \gamma$라 하고, 처음으로 다른 자리를 각각 $p_1$, $p_2$, 둘 가운데 크지 않은 것을 $m$이라 하자. $k < m$이면 $\alpha_k = \beta_k = \gamma_k$이다. $m \le p_1$이므로 $\alpha_m \le \beta_m$이고($m < p_1$이면 같고 $m = p_1$이면 작다), 같은 까닭으로 $\beta_m \le \gamma_m$이다. $m$은 $p_1$이거나 $p_2$이므로 두 부등식 가운데 적어도 하나는 $<$로 성립하고, $\alpha_m < \gamma_m$이다. 따라서 $\alpha \ne \gamma$이고 처음으로 다른 자리는 $m$이며 $\alpha \prec_{\mathrm{lex}} \gamma$이다. 그러므로 $\preceq_{\mathrm{lex}}$는 전순서이다.

정수의 부등식에 같은 수를 더하거나 빼도 바뀌지 않으므로, $\alpha + \gamma$와 $\beta + \gamma$가 다른 자리는 $\alpha$와 $\beta$가 다른 자리와 같고 자리마다 대소도 같다. 따라서 (나)가 성립한다. $\alpha \ne \mathbf{0}$이면 $\mathbf{0}$과 처음으로 다른 자리 $p$에서 $\alpha_p \ne 0$이고 $\alpha_p \ge 0$이므로 $0 < \alpha_p$이고, $\mathbf{0} \prec_{\mathrm{lex}} \alpha$이다. 그러므로 (가)가 성립하고 $\preceq_{\mathrm{lex}}$는 단항식 순서이다.

$i < j$이면 $\mathbf{u}_j$와 $\mathbf{u}_i$가 다른 자리는 $i$와 $j$이고 처음으로 다른 자리는 $i$이다. $i$번째 성분은 각각 $0$과 $1$이므로 $\mathbf{u}_j \prec_{\mathrm{lex}} \mathbf{u}_i$이다.

끝으로 $\beta$의 처음 $k$개의 성분이 모두 $0$이고 $\alpha \preceq_{\mathrm{lex}} \beta$라 하자. $\alpha = \beta$이면 당연하다. $\alpha \ne \beta$이면 처음으로 다른 자리 $p$에서 $0 \le \alpha_p < \beta_p$이므로 $\beta_p \ne 0$이고, 따라서 $p > k$이다. $i \le k$이면 $i < p$이므로 $\alpha_i = \beta_i = 0$이다.

**2의 증명.** $\sigma(k) = n + 1 - k$로 정한 전단사 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$을 쓰고 $\alpha^{*} = \alpha \circ \sigma^{-1}$로 두자. $\sigma$의 역함수는 $\sigma$ 자신이므로 $\alpha^{*}$의 $k$번째 성분은 $\alpha_{n+1-k}$이다. 지수 (8)에 의해 $\alpha$에 $\alpha^{*}$를 대응시키는 함수는 전단사이고 $(\alpha + \gamma)^{*} = \alpha^{*} + \gamma^{*}$이다. $\alpha$와 $\beta$가 마지막으로 다른 자리가 $q$이면 $\alpha^{*}$와 $\beta^{*}$가 처음으로 다른 자리는 $n + 1 - q$이고, 그 자리의 성분은 $\alpha_q$와 $\beta_q$이다. 따라서 $\alpha \prec_{\mathrm{rev}} \beta$인 것은 정확히 $\beta^{*} \prec_{\mathrm{lex}} \alpha^{*}$일 때이다. (1)에 의해 $\prec_{\mathrm{lex}}$는 엄격한 전순서이고 같은 벡터를 더해도 유지되므로 $\prec_{\mathrm{rev}}$도 그렇다. 곧 $\preceq_{\mathrm{rev}}$는 (나)를 만족하는 전순서이다. $n \ge 1$이면 $\mathbf{u}_1$과 $\mathbf{0}$이 다른 자리는 $1$뿐이고 $1 > 0$이므로 $\mathbf{u}_1 \prec_{\mathrm{rev}} \mathbf{0}$이다. 따라서 (가)가 성립하지 않는다.

**3의 증명.** $k$번째 성분이 $w_k\alpha_k$인 지수 벡터의 전체 차수가 $|\alpha|_w$이다. $w_k(\alpha_k + \beta_k) = w_k\alpha_k + w_k\beta_k$이므로 지수 (4)의 (ii)에 의해 $|\alpha + \beta|_w = |\alpha|_w + |\beta|_w$이다. 또 지수 (4)의 (i)에 의해 $|\alpha|_w \ge 0$이고, $|\alpha|_w = 0$인 것은 정확히 모든 $k$에서 $w_k\alpha_k = 0$일 때이다.

$\prec^{w}$가 엄격한 전순서임을 보인다. $\alpha \prec^{w} \alpha$이면 $|\alpha|_w < |\alpha|_w$이거나 $\alpha \prec \alpha$인데 둘 다 거짓이다. $\alpha \prec^{w} \beta$이고 $\beta \prec^{w} \gamma$라 하자. $|\alpha|_w \le |\beta|_w \le |\gamma|_w$이다. 하나라도 $<$이면 $|\alpha|_w < |\gamma|_w$이고, 둘 다 등호이면 $\alpha \prec \beta \prec \gamma$이므로 $\alpha \prec \gamma$이다. 어느 경우에나 $\alpha \prec^{w} \gamma$이다. $\alpha \ne \beta$이면 무게가 다를 때는 무게가 작은 쪽이, 같을 때는 $\prec$로 작은 쪽이 $\prec^{w}$로 작다. 따라서 $\preceq^{w}$는 전순서이다.

$\alpha \prec^{w} \beta$라 하자. $|\alpha|_w < |\beta|_w$이면 양쪽에 $|\gamma|_w$를 더해 $|\alpha + \gamma|_w < |\beta + \gamma|_w$이다. $|\alpha|_w = |\beta|_w$이고 $\alpha \prec \beta$이면 $|\alpha + \gamma|_w = |\beta + \gamma|_w$이고, [[monomial-order|단항식 순서]]의 (1)에 의해 $\alpha + \gamma \prec \beta + \gamma$이다. 따라서 $\alpha + \gamma \prec^{w} \beta + \gamma$이고 (나)가 성립한다.

(가)를 보인다. $\alpha$에 대하여 $|\mathbf{0}|_w = 0 \le |\alpha|_w$이다. $0 < |\alpha|_w$이면 $\mathbf{0} \prec^{w} \alpha$이다. $|\alpha|_w = 0$이라 하자. $\preceq$가 단항식 순서이면 $\mathbf{0} \preceq \alpha$이므로 $\mathbf{0} \preceq^{w} \alpha$이다. $w$의 모든 성분이 $1$ 이상이면 모든 $k$에서 $w_k\alpha_k = 0$이고 $w_k \ne 0$이므로 $\alpha_k = 0$이다. 곧 $\alpha = \mathbf{0}$이고 $\mathbf{0} \preceq^{w} \alpha$이다.

마지막 문장은 $\alpha = \beta$이면 당연하고, $\alpha \prec^{w} \beta$이면 정의에서 나온다.

**4의 증명.** $\preceq_{\mathrm{dlex}}$와 $\preceq_{\mathrm{drl}}$은 성분이 모두 $1$인 $w$로 $\preceq_{\mathrm{lex}}$와 $\preceq_{\mathrm{rev}}$에서 만든 $\preceq^{w}$이다. (1), (2), (3)에 의해 둘 다 단항식 순서이고, $|\alpha| < |\beta|$이면 정의에 의해 $\alpha$가 엄격하게 작으므로 차수 순서이다. $i < j$라 하자. $|\mathbf{u}_i| = |\mathbf{u}_j| = 1$이다. (1)에 의해 $\mathbf{u}_j \prec_{\mathrm{lex}} \mathbf{u}_i$이므로 $\mathbf{u}_j \prec_{\mathrm{dlex}} \mathbf{u}_i$이다. $\mathbf{u}_j$와 $\mathbf{u}_i$가 마지막으로 다른 자리는 $j$이고 그 성분은 각각 $1$과 $0$이므로 $\mathbf{u}_j \prec_{\mathrm{rev}} \mathbf{u}_i$이고 $\mathbf{u}_j \prec_{\mathrm{drl}} \mathbf{u}_i$이다.

**5의 증명.** (i) $\beta \preceq \alpha$라 하자. $|\alpha| < |\beta|$이면 $\alpha \prec \beta$가 되어 순서 (1)의 (iii)에 어긋나므로 $|\beta| \le |\alpha|$이다. 따라서 $\{\beta : \beta \preceq \alpha\}$는 지수 (6)의 (iii)에 의해 유한집합인 $\{\beta : |\beta| \le |\alpha|\}$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1번에 의해 유한집합이다.

(ii) $L = \{\beta : \beta \prec_{\mathrm{lex}} \mathbf{u}_1\}$로 두고, $\beta$에 $\beta_2$를 대응시키는 함수 $L \to \mathbb{Z}$를 보자. 자연수 $j$마다 둘째 성분이 $j$이고 다른 성분이 모두 $0$인 $\beta$는 $\mathbf{u}_1$과 처음으로 다른 자리가 $1$이고 $0 < 1$이므로 $L$에 속한다. 따라서 이 함수의 상은 $\mathbb{N}$을 부분집합으로 갖고, [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 2번에 의해 무한집합이다. [[image-of-finite-set|유한집합의 상]]의 1번에 의해 $L$은 유한집합이 아니다. (i)에 의해 $\preceq_{\mathrm{lex}}$는 차수 순서가 아니다.

**6의 증명.** (i) (1)과 (4)에 의해 셋 다 단항식 순서이므로 [[monomial-order|단항식 순서]]의 (4)에 의해 $\le$와 같다.

(ii) $n \ge 2$이면 $\preceq_{\mathrm{dlex}}$와 $\preceq_{\mathrm{drl}}$은 차수 순서이고 $\preceq_{\mathrm{lex}}$는 (5)의 (ii)에 의해 차수 순서가 아니므로 다르다. $n = 2$라 하자. $|\alpha| \ne |\beta|$이면 두 순서 모두 전체 차수가 작은 쪽이 작다. $|\alpha| = |\beta|$이고 $\alpha \ne \beta$라 하자. $\alpha_1 + \alpha_2 = \beta_1 + \beta_2$이므로 $\alpha_1 < \beta_1$인 것은 정확히 $\alpha_2 > \beta_2$일 때이고, $\alpha_1 = \beta_1$인 것은 정확히 $\alpha_2 = \beta_2$일 때이다. $\alpha \ne \beta$이므로 두 자리에서 모두 다르고, 처음으로 다른 자리는 $1$, 마지막으로 다른 자리는 $2$이다. 따라서 $\alpha \prec_{\mathrm{lex}} \beta$인 것은 정확히 $\alpha_1 < \beta_1$, 곧 $\alpha_2 > \beta_2$, 곧 $\alpha \prec_{\mathrm{rev}} \beta$일 때이다. 그러므로 $\preceq_{\mathrm{dlex}}$와 $\preceq_{\mathrm{drl}}$은 같다.

(iii) $n \ge 3$이라 하고 $\alpha = \mathbf{u}_2 + \mathbf{u}_2$, $\beta = \mathbf{u}_1 + \mathbf{u}_3$으로 두자. $|\alpha| = |\beta| = 2$이다. 다른 자리는 $1$, $2$, $3$이다. 처음으로 다른 자리 $1$에서 $\alpha_1 = 0 < 1 = \beta_1$이므로 $\alpha \prec_{\mathrm{dlex}} \beta$이다. 마지막으로 다른 자리 $3$에서 $\beta_3 = 1 > 0 = \alpha_3$이므로 $\beta \prec_{\mathrm{rev}} \alpha$이고 $\beta \prec_{\mathrm{drl}} \alpha$이다. 따라서 두 순서는 다르다.

**7의 증명.** $n = 2$이고 $\alpha \ne \beta$라 하자. 처음으로 다른 자리가 $1$인 것은 정확히 $\alpha_1 \ne \beta_1$일 때이고, $2$인 것은 정확히 $\alpha_1 = \beta_1$이고 $\alpha_2 \ne \beta_2$일 때이다. 따라서 $\alpha \prec_{\mathrm{lex}} \beta$인 것은 정확히 "$\alpha_1 < \beta_1$이거나, $\alpha_1 = \beta_1$이고 $\alpha_2 < \beta_2$"일 때이고, 이것은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 (1)에 의해 곱집합의 사전식 순서로 $(\alpha_1, \alpha_2)$가 $(\beta_1, \beta_2)$보다 엄격하게 작다는 것이다. $\alpha = \beta$인 것은 정확히 두 순서쌍이 같을 때이므로 등호를 넣은 꼴도 같다.
:::

## 예시와 반례

:::example[세 순서가 모두 다르게 늘어놓는 세 벡터]
$n = 3$일 때 $\alpha = (2, 0, 1)$, $\beta = (1, 2, 0)$, $\gamma = (0, 0, 4)$를 비교해 봅시다. 전체 차수는 $3$, $3$, $4$입니다.

- 사전식 순서에서는 첫째 성분이 $0 < 1 < 2$이므로 $\gamma \prec_{\mathrm{lex}} \beta \prec_{\mathrm{lex}} \alpha$입니다.
- 차수 사전식 순서에서는 차수가 $4$인 $\gamma$가 가장 크고, $\alpha$와 $\beta$는 첫째 성분으로 비교해 $\beta \prec_{\mathrm{dlex}} \alpha \prec_{\mathrm{dlex}} \gamma$입니다.
- 차수 역사전식 순서에서도 $\gamma$가 가장 큽니다. $\alpha$와 $\beta$는 셋째 성분에서 $1 > 0$이므로 셋째 성분이 큰 $\alpha$가 작아서 $\alpha \prec_{\mathrm{drl}} \beta \prec_{\mathrm{drl}} \gamma$입니다.
:::

:::example[무게 (2, 1) 을 먼저 보는 순서]
$n = 2$, $w = (2, 1)$이고 무게가 같으면 사전식으로 비교하는 순서를 봅시다. $(1, 0)$, $(0, 2)$, $(0, 3)$의 무게는 $2$, $2$, $3$입니다. $(0, 2) \prec_{\mathrm{lex}} (1, 0)$이므로 이 순서로는 $(0, 2)$, $(1, 0)$, $(0, 3)$의 차례로 커집니다. 전체 차수로 보면 $(0, 2)$가 $(1, 0)$보다 크므로 이 순서는 차수 순서가 아니고, $(1, 0)$보다 큰 $(0, k)$가 있으므로 사전식 순서도 아닙니다.
:::

:::counterexample[무게만 비교하는 관계]
$n = 2$, $w = (2, 1)$일 때 $|\alpha|_w \le |\beta|_w$만으로 정한 관계는 순서가 아닙니다. $(1, 0)$과 $(0, 2)$의 무게가 둘 다 $2$이므로 서로가 서로의 이하인데 두 벡터는 다르기 때문입니다. 무게가 같을 때 볼 전순서를 함께 정해야 합니다.
:::

:::counterexample[무게에 0 이 있고 다음 규칙이 (가)를 만족하지 않는 경우]
$n = 2$, $w = (0, 1)$이고 무게가 같으면 $\preceq_{\mathrm{rev}}$로 비교하는 순서를 봅시다. $\mathbf{u}_1 = (1, 0)$과 $\mathbf{0}$의 무게는 둘 다 $0$이고 (2)에 의해 $\mathbf{u}_1 \prec_{\mathrm{rev}} \mathbf{0}$이므로 $\mathbf{u}_1$이 $\mathbf{0}$보다 작습니다. 이 순서는 (나)를 만족하지만 단항식 순서가 아닙니다. (3)의 둘째 문장에서 두 가정이 모두 빠진 경우입니다.
:::

## 확인 질문

:::check[$n = 3$일 때 $(1, 0, 2)$와 $(0, 3, 0)$을 세 순서로 비교하면?]
전체 차수는 둘 다 $3$입니다. 처음으로 다른 자리는 $1$이고 $0 < 1$이므로 사전식과 차수 사전식에서는 $(0, 3, 0)$이 작습니다. 마지막으로 다른 자리는 $3$이고 $2 > 0$이므로 차수 역사전식에서는 $(1, 0, 2)$가 작습니다.
:::

:::check[$n = 2$일 때 $\preceq_{\mathrm{lex}}$에서 $(1, 0)$ 바로 아래의 벡터, 곧 $(1, 0)$보다 작은 것 가운데 가장 큰 것이 있는가?]
없습니다. $(1, 0)$보다 작은 벡터는 첫째 성분이 $0$인 $(0, k)$들이고, $(0, k) \prec_{\mathrm{lex}} (0, k + 1) \prec_{\mathrm{lex}} (1, 0)$이므로 그 가운데 가장 큰 것은 없습니다. 차수 순서였다면 (5)의 (i)에 의해 아래에 있는 것이 유한 개이므로, $\mathbf{0}$이 아닌 벡터마다 바로 아래의 벡터가 있습니다.
:::
