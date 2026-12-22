---
title: 소거 순서
title_en: Elimination Orders
aliases: [elimination order, elimination ordering, 소거를 위한 단항식 순서, 묶음 순서, block order]
kind: definition
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 처음 몇 개의 부정원이 나타나는 단항식이 그 부정원이 나타나지 않는 모든 단항식보다 큰 단항식 순서를 소거 순서라 한다. 사전식 순서와, 없앨 부정원에 무게를 주어 먼저 비교하는 순서가 그런 순서임을 보이고, 소거 순서에서는 선두 지수만 보고도 어떤 부정원이 다항식에 나타나지 않는지 알 수 있다는 것과, 남은 부정원의 다항식환에 물려주는 순서를 다룬다.
requires: [set, subset, function, injective-surjective-bijective, partial-order, field, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, monomial-order, standard-monomial-orders, leading-exponent]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4 Elementary computational algebraic geometry methods, Definition 2.13 뒤의 목록의 'Block order' (p.27), Example 2.14 (p.28); 2.4.3 Application of Gröbner basis, Elimination theory, Theorem 2.26과 그 뒤의 문단 (p.37)"
    checked: original
    note: "출처는 변수를 여러 묶음으로 나누어 묶음마다 차례로 비교하는 순서를 'block order' 라 하고, 앞쪽 변수를 없애는 정리를 사전식 순서로 진술한 뒤 실제 계산에는 사전식 순서 대신 두 묶음의 block order 를 자주 쓴다고 적는다. 이 항목은 이런 순서들이 함께 갖는 성질을 정의로 삼았다. 두 묶음의 block order 는 이 정의를 만족한다. Example 2.14 는 x 를 앞 묶음, y 와 z 를 뒤 묶음으로 한 block order 에서 x 가 y² 보다 크고 y 는 z² 보다 작다고 적는다. 예시 '세 부정원에서 앞의 하나와 앞의 둘'도 세 부정원에서 이런 비교를 한다."
  - ref: de-loera-et-al-graph-coloring-ideals
    loc: "2.2절, Theorem 2.7 (p.6), Theorem 2.7 의 증명 (p.7)"
    checked: original
    note: "출처는 'elimination order' 라는 말을 정의 없이 쓰고 사전식 순서를 그 예로 든다. p.7 은 소거 순서를 더 적은 변수로 제한한 것도 소거 순서라고 적는다. (5)는 뒤쪽 부정원으로 제한한 것이 단항식 순서라는 것까지를 진술한다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.3 Monomial orders, Definition 6.3.16과 그 뒤의 문단 (p.505)"
    checked: original
    note: "출처는 사전식 순서에서 x₁ 이 x₂ 의 모든 거듭제곱보다 크다고 적는다. (2)의 첫 문장이 n = 2, k = 1 일 때 말하는 것의 한 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이고 $k$는 $0 \le k \le n$인 정수이다. $\mathbb{Z}_{\ge 0}^n$과 합, $\mathbf{0}$, 단위 지수 $\mathbf{u}_i$, 전체 차수 $|\alpha|$는 [[exponent-vectors|지수 벡터]]의 것이고, 단항식 순서와 조건 (가), (나)는 [[monomial-order|단항식 순서]]의 것이다.

$\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서 $\preceq$가 처음 $k$개의 부정원의 **소거 순서**(elimination order)인 것은 정확히, $\beta$의 처음 $k$개의 성분이 모두 $0$이고 $\alpha \preceq \beta$인 모든 $\alpha, \beta \in \mathbb{Z}_{\ge 0}^n$에 대하여 $\alpha$의 처음 $k$개의 성분도 모두 $0$일 때이다.

다음이 성립한다. (1)–(5)에서 $\preceq$는 $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서이다.

1. (다른 꼴과 양 끝) $\preceq$가 처음 $k$개의 부정원의 소거 순서인 것은 정확히, 처음 $k$개의 성분이 모두 $0$인 모든 $\beta$와 처음 $k$개의 성분 가운데 $0$이 아닌 것이 있는 모든 $\alpha$에 대하여 $\beta \prec \alpha$일 때이다. $k = 0$이거나 $k = n$이면 모든 단항식 순서가 처음 $k$개의 부정원의 소거 순서이다.
2. (사전식 순서) [[standard-monomial-orders|사전식 순서]] $\preceq_{\mathrm{lex}}$는 $0 \le k \le n$인 모든 $k$에 대하여 처음 $k$개의 부정원의 소거 순서이다. 거꾸로 $\preceq$가 $0 \le k \le n$인 모든 $k$에 대하여 처음 $k$개의 부정원의 소거 순서이면 $\preceq$는 $\preceq_{\mathrm{lex}}$이다.
3. (무게를 먼저 보는 순서) $w \in \mathbb{Z}_{\ge 0}^n$의 처음 $k$개의 성분이 모두 $1$ 이상이고 나머지 성분이 모두 $0$이면, 사전식 순서와 차수 순서의 (3)의 순서 $\preceq^{w}$는 처음 $k$개의 부정원의 소거 순서이다. 처음 $k$개의 성분이 모두 $0$인 $\alpha$, $\beta$에 대하여 $\alpha \preceq^{w} \beta$인 것은 정확히 $\alpha \preceq \beta$일 때이다.
4. (차수 순서) $1 \le k \le n - 1$이고 $\preceq$가 [[standard-monomial-orders|차수 순서]]이면 $\preceq$는 처음 $k$개의 부정원의 소거 순서가 아니다.
5. (남은 부정원의 순서) $\tau : \{1, \dots, n - k\} \to \{1, \dots, n\}$을 $\tau(i) = k + i$인 단사 함수라 하고, $\beta \in \mathbb{Z}_{\ge 0}^{n-k}$에 대하여 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (1)의 $\tau_*\beta$, 곧 처음 $k$개의 성분이 $0$이고 그 뒤에 $\beta$의 성분이 차례로 놓인 길이 $n$인 지수 벡터를 생각하자. $\mathbb{Z}_{\ge 0}^{n-k}$ 위의 관계 $\preceq'$을 "$\beta \preceq' \gamma$인 것은 정확히 $\tau_*\beta \preceq \tau_*\gamma$일 때"로 정하면 $\preceq'$은 단항식 순서이다. 이것을 $\preceq$가 뒤의 $n - k$개의 부정원에 **물려주는 순서**라 한다. $\preceq$가 $\preceq_{\mathrm{lex}}$이면 $\preceq'$은 $\mathbb{Z}_{\ge 0}^{n-k}$ 위의 사전식 순서이다.
6. (선두 지수로 알아보기) $F$가 [[field|체]]이고 $P = F[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $P_{\{k+1, \dots, n\}}$은 부정원 하나 떼어 내기의, 처음 $k$개의 부정원이 나타나지 않는 다항식의 집합이고, $\varepsilon_\tau : F[X_1, \dots, X_{n-k}] \to P$는 그 (1)의, $X_i$를 $X_{k+i}$로 보내는 함수이다. $\preceq$에 관한 [[leading-exponent|선두 지수와 선두계수]]를 $\operatorname{lead}$, $\operatorname{lc}$로, $\preceq'$에 관한 것을 $\operatorname{lead}'$, $\operatorname{lc}'$으로 쓴다.
   - (i) $h \in F[X_1, \dots, X_{n-k}]$, $h \ne 0$이면 $\varepsilon_\tau(h) \ne 0$이고 $\operatorname{lead}(\varepsilon_\tau(h)) = \tau_*(\operatorname{lead}'(h))$, $\operatorname{lc}(\varepsilon_\tau(h)) = \operatorname{lc}'(h)$이다.
   - (ii) $\preceq$가 처음 $k$개의 부정원의 소거 순서인 것은 정확히, $0$이 아닌 모든 $f \in P$에 대하여 "$f \in P_{\{k+1, \dots, n\}}$인 것은 정확히 $\operatorname{lead}(f)$의 처음 $k$개의 성분이 모두 $0$일 때"가 성립할 때이다.
:::

:::english
Let $n \ge 0$ be an integer and $k$ an integer with $0 \le k \le n$. The set $\mathbb{Z}_{\ge 0}^n$, the sum, $\mathbf{0}$, the unit exponents $\mathbf{u}_i$ and the total degree $|\alpha|$ are those of the entry on exponent vectors; monomial orders and the conditions (가), (나) are those of the entry on monomial orders.

A monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$ is an **elimination order** for the first $k$ indeterminates if and only if, for all $\alpha, \beta \in \mathbb{Z}_{\ge 0}^n$ such that the first $k$ components of $\beta$ are all $0$ and $\alpha \preceq \beta$, the first $k$ components of $\alpha$ are all $0$ as well.

The following hold. In (1)–(5), $\preceq$ is a monomial order on $\mathbb{Z}_{\ge 0}^n$.

1. (Another form, and the two ends) $\preceq$ is an elimination order for the first $k$ indeterminates if and only if $\beta \prec \alpha$ for every $\beta$ whose first $k$ components are all $0$ and every $\alpha$ having a nonzero component among the first $k$. If $k = 0$ or $k = n$, then every monomial order is an elimination order for the first $k$ indeterminates.
2. (The lexicographic order) The lexicographic order $\preceq_{\mathrm{lex}}$ is an elimination order for the first $k$ indeterminates for every $k$ with $0 \le k \le n$. Conversely, if $\preceq$ is an elimination order for the first $k$ indeterminates for every $k$ with $0 \le k \le n$, then $\preceq$ is $\preceq_{\mathrm{lex}}$.
3. (Orders comparing weights first) If the first $k$ components of $w \in \mathbb{Z}_{\ge 0}^n$ are all at least $1$ and the remaining ones are all $0$, then the order $\preceq^{w}$ of part (3) of the entry on lexicographic and graded orders is an elimination order for the first $k$ indeterminates. For $\alpha$, $\beta$ whose first $k$ components are all $0$, one has $\alpha \preceq^{w} \beta$ if and only if $\alpha \preceq \beta$.
4. (Degree-compatible orders) If $1 \le k \le n - 1$ and $\preceq$ is a degree-compatible order, then $\preceq$ is not an elimination order for the first $k$ indeterminates.
5. (The order on the remaining indeterminates) Let $\tau : \{1, \dots, n - k\} \to \{1, \dots, n\}$ be the injective function $\tau(i) = k + i$, and for $\beta \in \mathbb{Z}_{\ge 0}^{n-k}$ consider $\tau_*\beta$ of part (1) of the entry on separating one indeterminate, that is, the exponent vector of length $n$ whose first $k$ components are $0$, followed by the components of $\beta$ in order. Define a relation $\preceq'$ on $\mathbb{Z}_{\ge 0}^{n-k}$ by: $\beta \preceq' \gamma$ if and only if $\tau_*\beta \preceq \tau_*\gamma$. Then $\preceq'$ is a monomial order. It is called the order that $\preceq$ **induces** on the last $n - k$ indeterminates. If $\preceq$ is $\preceq_{\mathrm{lex}}$, then $\preceq'$ is the lexicographic order on $\mathbb{Z}_{\ge 0}^{n-k}$.
6. (Reading it off the leading exponent) Let $F$ be a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Let $P_{\{k+1, \dots, n\}}$ be the set, from the entry on separating one indeterminate, of the polynomials in which the first $k$ indeterminates do not occur, and let $\varepsilon_\tau : F[X_1, \dots, X_{n-k}] \to P$ be the function of its part (1), which sends $X_i$ to $X_{k+i}$. Write $\operatorname{lead}$, $\operatorname{lc}$ for the leading exponent and leading coefficient with respect to $\preceq$, and $\operatorname{lead}'$, $\operatorname{lc}'$ for those with respect to $\preceq'$.
   - (i) If $h \in F[X_1, \dots, X_{n-k}]$ and $h \ne 0$, then $\varepsilon_\tau(h) \ne 0$, $\operatorname{lead}(\varepsilon_\tau(h)) = \tau_*(\operatorname{lead}'(h))$ and $\operatorname{lc}(\varepsilon_\tau(h)) = \operatorname{lc}'(h)$.
   - (ii) $\preceq$ is an elimination order for the first $k$ indeterminates if and only if, for every nonzero $f \in P$, one has $f \in P_{\{k+1, \dots, n\}}$ exactly when the first $k$ components of $\operatorname{lead}(f)$ are all $0$.
:::

## 직관

연립방정식에서 $X_1$을 없앤다는 것은 $X_1$이 나타나지 않는 식을 얻는다는 뜻입니다. 나눗셈과 그뢰브너 기저는 다항식의 가장 큰 항만 보고 움직이므로, 가장 큰 항에 $X_1$이 없을 때 다항식 전체에 $X_1$이 없다고 말할 수 있으면 편합니다. 소거 순서는 바로 그렇게 되는 순서입니다. (6)의 (ii)가 이것을 말하고, 이 성질을 갖는 순서는 소거 순서뿐입니다.

그러려면 없앨 부정원이 하나라도 들어 있는 단항식은 들어 있지 않은 단항식보다 언제나 커야 합니다. $k = 1$, $n = 2$라면 $X$가 $Y^{100}$보다도 커야 합니다. 차수를 먼저 보는 순서에서는 $X$가 $Y^2$보다 작으므로 이 일을 할 수 없습니다.

사전식 순서는 앞자리부터 비교하므로 처음 $k$개를 없애는 일을 모든 $k$에서 한꺼번에 해냅니다. (2)의 뒷부분은 모든 $k$에서 그런 순서가 사전식 순서밖에 없다는 것입니다. 정해진 $k$ 하나에서만 필요하다면 다른 선택도 있습니다. (3)처럼 없앨 부정원의 차수를 먼저 비교하고, 그것이 같을 때 원하는 순서로 비교하면 됩니다.

이 강의는 없앨 부정원을 늘 앞쪽에 둡니다. 다른 부정원을 없애고 싶으면 번호를 다시 매겨 앞으로 옮긴 뒤에 이 항목을 씁니다.

## 증명

:::idea
정의의 조건을 전순서의 성질로 뒤집어 적은 것이 (1)이다. 나머지는 처음 $k$개의 성분이 $0$인 지수 벡터가 무엇과 비교되는지를 순서마다 읽어 낸다. (6)의 (ii)에서는 받침의 모든 원소가 선두 지수 이하라는 것을 쓴다.
:::

:::hint
(2)의 뒷부분에서는 $\alpha \prec_{\mathrm{lex}} \beta$인 두 지수 벡터에서 함께 있는 앞부분을 빼고, 처음으로 다른 자리까지를 $k$로 잡으세요.
:::

:::proof
처음 $k$개의 성분이 모두 $0$인 지수 벡터를 이 증명에서 "앞이 빈" 지수 벡터라 하자. 순서 (1)은 [[monomial-order|단항식 순서]]의 (1)이고, 표준 (1)과 표준 (3)은 [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (1)과 (3)이다.

**1의 증명.** 정의의 조건은 "$\beta$가 앞이 비고 $\alpha$가 앞이 비지 않으면 $\alpha \preceq \beta$가 아니다"와 같다. $\preceq$는 전순서이므로 $\alpha \preceq \beta$가 아닌 것은 정확히 $\beta \prec \alpha$일 때이다. $k = 0$이면 모든 지수 벡터가 앞이 비어 있으므로 조건이 성립한다. $k = n$이면 앞이 빈 지수 벡터는 $\mathbf{0}$뿐이고, $\alpha \preceq \mathbf{0}$이면 (가)의 $\mathbf{0} \preceq \alpha$와 합쳐 $\alpha = \mathbf{0}$이다.

**2의 증명.** 첫 문장은 표준 (1)이다. $\preceq$가 모든 $k$에서 처음 $k$개의 부정원의 소거 순서라 하고 $\alpha \prec_{\mathrm{lex}} \beta$라 하자. 처음으로 다른 자리를 $p$라 하면 $i < p$에서 $\alpha_i = \beta_i$이고 $\alpha_p < \beta_p$이다. $i \le p$이면 $\delta_i = \alpha_i$, $i > p$이면 $\delta_i = 0$인 지수 벡터 $\delta$를 잡으면 $\delta \le \alpha$이고 $\delta \le \beta$이다. $\alpha - \delta$의 처음 $p$개의 성분은 모두 $0$이고, $\beta - \delta$의 $p$번째 성분은 $\beta_p - \alpha_p > 0$이다. $k = p$에서 (1)을 쓰면 $\alpha - \delta \prec \beta - \delta$이고, 순서 (1)에 의해 $\delta$를 더해도 $\alpha \prec \beta$이다. 따라서 $\alpha \prec_{\mathrm{lex}} \beta$이면 $\alpha \prec \beta$이다. $\alpha \prec_{\mathrm{lex}} \beta$가 아니면 $\beta \preceq_{\mathrm{lex}} \alpha$이므로 $\beta = \alpha$이거나 $\beta \prec \alpha$이고, 어느 경우에나 $\alpha \prec \beta$가 아니다. 그러므로 두 순서는 같다.

**3의 증명.** 표준 (3)에 의해 $\preceq^{w}$는 단항식 순서이고, $\alpha \preceq^{w} \beta$이면 $|\alpha|_w \le |\beta|_w$이다. $|\alpha|_w = \sum_{i=1}^{n} w_i\alpha_i$의 항은 모두 $0$ 이상이고 $i > k$인 항은 $0$이며 $i \le k$이면 $w_i \ge 1$이므로, $|\alpha|_w = 0$인 것은 정확히 $\alpha$가 앞이 비어 있을 때이다. $\beta$가 앞이 비고 $\alpha \preceq^{w} \beta$이면 $|\alpha|_w \le |\beta|_w = 0$이므로 $\alpha$도 앞이 비어 있다. $\alpha$, $\beta$가 모두 앞이 비어 있으면 두 무게가 모두 $0$으로 같으므로 $\preceq^{w}$의 정의에 의해 $\preceq$로 비교한다.

**4의 증명.** $\beta = \mathbf{u}_n + \mathbf{u}_n$으로 두면 $k \le n - 1$이므로 $\beta$는 앞이 비어 있고 $|\beta| = 2$이다. $|\mathbf{u}_1| = 1 < 2$이고 $\preceq$는 차수 순서이므로 $\mathbf{u}_1 \prec \beta$이다. $k \ge 1$이므로 $\mathbf{u}_1$은 앞이 비어 있지 않다. 정의의 조건이 깨진다.

**5의 증명.** $\tau_*$는 단사이고 $\tau_*\mathbf{0} = \mathbf{0}$, $\tau_*(\beta + \gamma) = \tau_*\beta + \tau_*\gamma$이다. 이것은 성분마다 확인된다. $\preceq$가 전순서이고 $\tau_*$가 단사이므로 $\preceq'$은 전순서이다. (가)는 $\mathbf{0} = \tau_*\mathbf{0} \preceq \tau_*\beta$이다. $\beta \preceq' \gamma$이면 $\tau_*(\beta + \delta) = \tau_*\beta + \tau_*\delta \preceq \tau_*\gamma + \tau_*\delta = \tau_*(\gamma + \delta)$이므로 (나)가 성립한다. $\beta \ne \gamma$일 때 $\tau_*\beta$와 $\tau_*\gamma$가 처음으로 다른 자리는 $\beta$와 $\gamma$가 처음으로 다른 자리 $p$에 대하여 $k + p$이고 그 자리의 성분은 $\beta_p$, $\gamma_p$이다. 따라서 $\preceq$가 사전식 순서이면 $\preceq'$도 사전식 순서이다.

**6의 증명.** 부정원 하나 떼어 내기의 (1)의 (i)에 의해 $\varepsilon_\tau$는 단사이고 $\operatorname{supp} \varepsilon_\tau(h) = \{\tau_*\beta : \beta \in \operatorname{supp} h\}$이며 $\tau_*\beta$에서의 계수는 $\operatorname{coef}_\beta(h)$이다.

(i) $\preceq'$의 정의에 의해, $\operatorname{supp} h$의 $\preceq'$에 관한 최대 원소 $\operatorname{lead}'(h)$의 $\tau_*$에 의한 상은 $\operatorname{supp} \varepsilon_\tau(h)$의 $\preceq$에 관한 최대 원소이다. 그 자리의 계수는 같다.

(ii) $P_{\{k+1, \dots, n\}}$은 받침의 원소가 모두 앞이 빈 다항식 전체이다. $\preceq$가 소거 순서이고 $f \ne 0$이라 하자. $f \in P_{\{k+1, \dots, n\}}$이면 $\operatorname{lead}(f) \in \operatorname{supp} f$는 앞이 비어 있다. 거꾸로 $\operatorname{lead}(f)$가 앞이 비어 있으면, 모든 $\alpha \in \operatorname{supp} f$에서 $\alpha \preceq \operatorname{lead}(f)$이므로 $\alpha$도 앞이 비어 있다.

$\preceq$가 소거 순서가 아니라 하자. 그러면 $\beta$는 앞이 비고 $\alpha$는 앞이 비지 않으며 $\alpha \preceq \beta$인 $\alpha$, $\beta$가 있다. $\alpha \ne \beta$이므로 $\alpha \prec \beta$이고, $f = X^\beta + X^\alpha$의 받침은 $\{\alpha, \beta\}$이며 $\operatorname{lead}(f) = \beta$는 앞이 비어 있다. 그러나 $\alpha \in \operatorname{supp} f$이므로 $f \notin P_{\{k+1, \dots, n\}}$이다.
:::

## 예시와 반례

:::example[세 부정원에서 앞의 하나와 앞의 둘]
$n = 3$이고 부정원을 $X, Y, Z$로 쓰겠습니다. 처음 한 개의 부정원의 소거 순서에서는 $X$가 $Y^aZ^b$ 꼴의 모든 단항식보다 큽니다. 처음 두 개의 부정원의 소거 순서에서는 $X$와 $Y$가 $Z$의 모든 거듭제곱보다 큽니다.

$w = (1, 1, 0)$과 차수 사전식 순서로 만든 $\preceq_{\mathrm{dlex}}^{w}$는 (3)에 의해 둘째 종류의 순서입니다. 그런데 이 순서에서는 $X$의 지수 $(1, 0, 0)$의 무게가 $1$이고 $Y^2$의 지수 $(0, 2, 0)$의 무게가 $2$이므로 $X$가 $Y^2$보다 작습니다. 처음 한 개의 부정원의 소거 순서는 아닙니다. 어떤 $k$에서 소거 순서라고 해서 더 작은 $k$에서도 그런 것은 아닙니다.
:::

:::example[선두항만 보고 부정원이 없음을 알기]
$P = \mathbb{Q}[X, Y]$에 사전식 순서를 줍시다. $0$이 아닌 $f \in P$의 선두항이 $3Y^4$이라는 것만 알면 $f$에는 $X$가 나타나지 않습니다. $X$가 들어 있는 항이 하나라도 있으면 그 항이 $Y^4$보다 크기 때문입니다. 그래서 $f$는 $3Y^4 + aY^3 + bY^2 + cY + d$ 꼴입니다.

차수 사전식 순서에서 선두항이 $3Y^4$인 다항식에는 $X^3$이나 $XY^2$ 같은 항이 있을 수 있습니다.
:::

:::counterexample[선두항에 $Y$가 없는 다항식 $X + Y$]
$P = \mathbb{Q}[X, Y]$와 사전식 순서에서 $f = X + Y$의 선두항은 $X$입니다. 선두항에 $Y$가 없지만 $f$에는 $Y$가 나타납니다. (6)의 (ii)는 처음 $k$개의 부정원에 관한 것이고, 뒤쪽 부정원에 관해서는 선두항만으로 같은 말을 할 수 없습니다. $Y$를 없애려면 $Y$가 $X$보다 앞에 오도록 번호를 다시 매깁니다.
:::

## 확인 질문

:::check[$n = 2$일 때 처음 한 개의 부정원의 소거 순서는 사전식 순서뿐인가?]
그렇습니다. (1)에 의해 $k = 0$과 $k = 2$에서는 모든 단항식 순서가 조건을 만족하므로, $k = 1$에서 소거 순서이면 $0 \le k \le 2$인 모든 $k$에서 소거 순서입니다. (2)의 뒷부분에 의해 그런 순서는 사전식 순서입니다. $n = 3$이면 사정이 다릅니다. 첫 예의 순서는 처음 두 개의 부정원의 소거 순서이지만 사전식 순서가 아닙니다.
:::

:::check[(3)에서 $w$의 처음 $k$개의 성분 가운데 $0$이 있으면 어떤 일이 생길 수 있는가?]
$n = 3$, $k = 2$, $w = (1, 0, 0)$이고 $\preceq$가 차수 사전식 순서라 합시다. $Y$와 $Z^2$의 무게는 모두 $0$이므로 차수 사전식 순서로 비교하여 $Y$가 $Z^2$보다 작습니다. $Z^2$에는 처음 두 부정원이 없고 $Y$에는 있으므로 처음 두 개의 부정원의 소거 순서가 아닙니다. $\preceq$ 자체가 사전식 순서였다면 무게를 이렇게 주어도 소거 순서입니다.
:::
