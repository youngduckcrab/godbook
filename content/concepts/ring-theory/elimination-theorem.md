---
title: 소거 정리
title_en: The Elimination Theorem
aliases: [elimination theorem, elimination ideal, 소거 아이디얼, 부정원 없애기]
kind: theorem
field: ring-theory
msc: ["13P10"]
level: undergrad
proof: full
summary: 아이디얼의 원소 가운데 처음 몇 개의 부정원이 나타나지 않는 것 전체를 소거 아이디얼이라 한다. 소거 순서에 관한 그뢰브너 기저에서 그 부정원이 나타나지 않는 원소만 골라내면 소거 아이디얼의 그뢰브너 기저가 된다는 것을 증명하고, 축소 그뢰브너 기저와 공통 영점에서 무엇을 말해 주는지 다룬다.
requires: [set, subset, function, injective-surjective-bijective, field, ring, subring, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, monomial-order, standard-monomial-orders, leading-exponent, groebner-basis, reduced-groebner-basis, buchberger-product-criterion, elimination-order]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Example 2.24 (p.35), Elimination theory, Theorem 2.26과 그 뒤의 문단 (p.37)"
    checked: original
    note: "출처는 F[y₁, …, y_m, z₁, …, z_n] 의 아이디얼 I 와 F[z₁, …, z_n] 의 교집합을 'elimination ideal' 이라 하고, y 들이 앞서는 사전식 순서에 관한 그뢰브너 기저에서 z 만 나타나는 것들이 이 아이디얼을 생성한다고 진술한다. 증명은 다른 책을 가리킨다('See Cox, Little and O’Shea [CLO15]'). 이 항목은 아무 소거 순서에서 진술하고, 골라낸 것이 생성할 뿐 아니라 그뢰브너 기저라는 것까지 증명한다. 증명은 이 사이트가 썼다. Example 2.24 는 grevlex 순서로 구한 기저에 한 변수만의 식이 나온 예이다. 예시 '한 부정원만의 식을 찾기'처럼 기저에서 한 변수만의 식을 읽는다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Theorem 1.31과 그 앞의 문단 (p.19)"
    checked: original
    note: "출처는 공통 영점이 유한 개인 아이디얼의 사전식 축소 그뢰브너 기저가 마지막 변수만의 식, 마지막 두 변수의 식, … 으로 층을 이룬다고 진술하고, 이것이 본질적으로 소거 정리의 결과라고 적는다. (2)를 사전식 순서에서 모든 k 에 쓰는 것과 같은 상황이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.4 Solving polynomial systems using Gröbner bases, Example 6.4.3 (pp.508–509)"
    checked: original
    note: "출처는 세 변수의 연립방정식에서 사전식 순서에 관한 그뢰브너 기저를 구하고 그 마지막 다항식에 z 만 나타난다는 것을 써서 푼다. (2)를 k = 2 로 쓰는 상황이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $k$는 $0 \le k \le n$인 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (1)에 따라, 처음 $k$개의 부정원이 나타나지 않는 다항식 전체 $A = P_{\{k+1, \dots, n\}}$은 $P$의 [[subring|부분환]]이고, $\tau(i) = k + i$일 때 $X_i$를 $X_{k+i}$로 보내는 $\varepsilon_\tau : F[X_1, \dots, X_{n-k}] \to P$는 상이 $A$인 단사 환 준동형이다. $P' = F[X_1, \dots, X_{n-k}]$으로 쓴다.

$I$가 $P$의 [[ideal|아이디얼]]이라 하자. $I \cap A$를 $I$에서 처음 $k$개의 부정원을 없앤 **소거 아이디얼**(elimination ideal)이라 하고, 이것을 $P'$으로 옮긴 것을
$$
\begin{aligned}
&I' = \{h \in P' : \varepsilon_\tau(h) \in I\} \\
&\ \ = \{h \in P' : \\
&\qquad h(X_{k+1}, \dots, X_n) \in I\}
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (아이디얼) $I \cap A$는 환 $A$의 아이디얼이고 $I'$은 $P'$의 아이디얼이며, $\varepsilon_\tau$는 $I'$에서 $I \cap A$로의 전단사를 준다. $I \cap A = \{0\}$인 것은 정확히 $I' = \{0\}$일 때이고, $1 \in I$인 것은 정확히 $1 \in I'$일 때이다.

(2)–(4)에서 $\preceq$는 $\mathbb{Z}_{\ge 0}^n$ 위의, 처음 $k$개의 부정원의 [[elimination-order|소거 순서]]이고, $\preceq'$은 $\preceq$가 뒤의 $n - k$개의 부정원에 물려주는 순서이다. [[groebner-basis|그뢰브너 기저]]와 [[reduced-groebner-basis|축소 그뢰브너 기저]]는 $P$에서는 $\preceq$에, $P'$에서는 $\preceq'$에 관한 것으로 하고, $\operatorname{lead}$는 $\preceq$에 관한 [[leading-exponent|선두 지수]]이다. $G = (g_1, \dots, g_s)$는 $I$의 그뢰브너 기저이고, $i_1 < \dots < i_t$는 $g_i \in A$인 번호 $i$를 모두 늘어놓은 것이며($t = 0$일 수 있다), $h_l$은 $\varepsilon_\tau(h_l) = g_{i_l}$인 $P'$의 원소이다.

2. (소거 정리) $(h_1, \dots, h_t)$는 $I'$의 그뢰브너 기저이다. 따라서
   $$
   I \cap A = g_{i_1}A + \cdots + g_{i_t}A
   $$
   이다. 여기서 $g_i \in A$인 것은 정확히 $\operatorname{lead}(g_i)$의 처음 $k$개의 성분이 모두 $0$일 때이다.
3. (없는 경우) $I \cap A = \{0\}$인 것은 정확히 $t = 0$일 때, 곧 $G$의 모든 항에 처음 $k$개의 부정원 가운데 하나가 나타날 때이다.
4. (축소) $G$가 $I$의 축소 그뢰브너 기저이면 $(h_1, \dots, h_t)$는 $I'$의 축소 그뢰브너 기저이다.
5. (공통 영점의 뒷부분) $E$가 체이고 $\iota : F \to E$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이며, $a \in E^n$이 모든 $f \in I$에서 $f^\iota(a) = 0$을 만족한다고 하자. 그러면 모든 $h \in I'$에서 $h^\iota(a_{k+1}, \dots, a_n) = 0$이다. $f^\iota$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 계수 사상의 값이다.
:::

:::english
Let $n \ge 0$ be an integer, $k$ an integer with $0 \le k \le n$, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. By part (1) of the entry on separating one indeterminate, the set $A = P_{\{k+1, \dots, n\}}$ of all polynomials in which the first $k$ indeterminates do not occur is a subring of $P$, and with $\tau(i) = k + i$ the function $\varepsilon_\tau : F[X_1, \dots, X_{n-k}] \to P$ sending $X_i$ to $X_{k+i}$ is an injective ring homomorphism with image $A$. Write $P' = F[X_1, \dots, X_{n-k}]$.

Let $I$ be an ideal of $P$. We call $I \cap A$ the **elimination ideal** obtained from $I$ by eliminating the first $k$ indeterminates, and we write
$$
\begin{aligned}
&I' = \{h \in P' : \varepsilon_\tau(h) \in I\} \\
&\ \ = \{h \in P' : \\
&\qquad h(X_{k+1}, \dots, X_n) \in I\}
\end{aligned}
$$
for its transport to $P'$. The following hold.

1. (Ideals) $I \cap A$ is an ideal of the ring $A$, $I'$ is an ideal of $P'$, and $\varepsilon_\tau$ gives a bijection from $I'$ to $I \cap A$. One has $I \cap A = \{0\}$ if and only if $I' = \{0\}$, and $1 \in I$ if and only if $1 \in I'$.

In (2)–(4), $\preceq$ is an elimination order on $\mathbb{Z}_{\ge 0}^n$ for the first $k$ indeterminates and $\preceq'$ is the order that $\preceq$ induces on the last $n - k$ indeterminates. Gröbner bases and reduced Gröbner bases are taken with respect to $\preceq$ in $P$ and with respect to $\preceq'$ in $P'$, and $\operatorname{lead}$ is the leading exponent with respect to $\preceq$. Let $G = (g_1, \dots, g_s)$ be a Gröbner basis of $I$, let $i_1 < \dots < i_t$ be the list of all indices $i$ with $g_i \in A$ (possibly $t = 0$), and let $h_l$ be the element of $P'$ with $\varepsilon_\tau(h_l) = g_{i_l}$.

2. (Elimination theorem) $(h_1, \dots, h_t)$ is a Gröbner basis of $I'$. Hence
   $$
   I \cap A = g_{i_1}A + \cdots + g_{i_t}A.
   $$
   Here $g_i \in A$ if and only if the first $k$ components of $\operatorname{lead}(g_i)$ are all $0$.
3. (When nothing is left) $I \cap A = \{0\}$ if and only if $t = 0$, that is, one of the first $k$ indeterminates occurs in every term of the sequence $G$.
4. (Reduced bases) If $G$ is a reduced Gröbner basis of $I$, then $(h_1, \dots, h_t)$ is a reduced Gröbner basis of $I'$.
5. (The tail of a common zero) Let $E$ be a field and $\iota : F \to E$ a ring homomorphism with $\iota(1) = 1$, and suppose that $a \in E^n$ satisfies $f^\iota(a) = 0$ for all $f \in I$. Then $h^\iota(a_{k+1}, \dots, a_n) = 0$ for all $h \in I'$. Here $f^\iota$ is the value of the coefficient map of the entry on the substitution homomorphism in several variables.
:::

## 직관

연립방정식 $f_1 = 0, \dots, f_s = 0$에서 $X_1$을 없애는 계산은 식들에 다항식을 곱해 더해서 $X_1$이 없는 식을 만드는 일입니다. 그렇게 만들 수 있는 식 전체가 $f_1P + \cdots + f_sP$ 안의, $X_1$이 나타나지 않는 원소 전체입니다. 이것은 무한히 많은 식이고, 그 가운데 어떤 것을 적어야 빠뜨리지 않은 것인지가 문제입니다.

소거 정리는 그 답이 이미 그뢰브너 기저 안에 들어 있다고 말합니다. 소거 순서로 그뢰브너 기저를 구한 다음, $X_1$이 없는 원소에만 표시를 하면 끝입니다. 새로 계산할 것이 없습니다.

왜 그런지는 나눗셈을 떠올리면 보입니다. $X_1$이 없는 다항식 $f \in I$의 선두항을 지울 수 있는 $g_i$는 선두항에 $X_1$이 없습니다. 소거 순서에서는 그런 $g_i$ 전체에 $X_1$이 없습니다. 그래서 $f$를 지워 가는 동안 $X_1$이 있는 $g_i$는 한 번도 쓰이지 않습니다. 소거 순서라는 가정이 쓰이는 곳은 선두항에서 다항식 전체로 넘어가는 이 단계입니다.

$A$와 $P'$을 따로 두는 것은 번호 때문입니다. $A$는 $P$ 안에 있는 부분환이고, $P'$은 부정원이 $n - k$개인 다항식환입니다. 그뢰브너 기저는 다항식환에서 정의했으므로 $P'$으로 옮겨 말합니다. 손으로 계산할 때는 $A$ 안에서 그대로 읽어도 됩니다.

## 증명

:::idea
$0$이 아닌 $h \in I'$을 $P$로 옮겨 $f = \varepsilon_\tau(h)$로 두고, $\operatorname{lead}(g_i) \le \operatorname{lead}(f)$인 $g_i$를 잡는다. 성분별 비교에서 $\operatorname{lead}(g_i)$의 처음 $k$개의 성분은 $0$이고, 소거 순서이므로 $g_i \in A$이다.
:::

:::hint
$\operatorname{lead}(f)$의 처음 $k$개의 성분이 $0$이고 $\operatorname{lead}(g_i) \le \operatorname{lead}(f)$이면 $\operatorname{lead}(g_i)$의 처음 $k$개의 성분은 무엇인가요?
:::

:::hint
선두 지수의 처음 $k$개의 성분이 모두 $0$인 다항식에는 처음 $k$개의 부정원이 나타날 수 있나요? [[elimination-order|소거 순서]]의 (6)을 보세요.
:::

:::proof
지수 벡터에 관한 $\tau_*$는 부정원 하나 떼어 내기의 (1)의 것, 곧 앞에 $0$을 $k$개 붙이는 함수이다. 소거 순서 (6)은 [[elimination-order|소거 순서]]의 (6)이다.

**1의 증명.** $I'$은 $\varepsilon_\tau$에 의한 $I$의 역상이다. $0 \in I'$이고, $h, h' \in I'$, $q \in P'$이면 $\varepsilon_\tau(h - h') = \varepsilon_\tau(h) - \varepsilon_\tau(h') \in I$이고 $\varepsilon_\tau(qh) = \varepsilon_\tau(q)\varepsilon_\tau(h) \in I$이므로 [[ideal|아이디얼]]의 (1)에 의해 $I'$은 $P'$의 아이디얼이다. 같은 까닭으로 $I \cap A$는 $0$을 품고 뺄셈과 $A$의 원소를 곱하는 것에 닫혀 있으므로 $A$의 아이디얼이다. $\varepsilon_\tau$는 단사이고 상이 $A$이므로 $I'$을 $I \cap A$로 일대일로 보내고, $I \cap A$의 모든 원소는 $I'$의 원소의 상이다. $\varepsilon_\tau(0) = 0$, $\varepsilon_\tau(1) = 1$이므로 나머지 두 동치가 따른다.

**2의 증명.** 마지막 문장은 $g_i \ne 0$이므로 소거 순서 (6)의 (ii)이다. $(h_1, \dots, h_t)$가 $I'$의 그뢰브너 기저임을 정의대로 확인한다. $\varepsilon_\tau(h_l) = g_{i_l}$은 $I$의 $0$이 아닌 원소이므로 $h_l \in I'$이고 $h_l \ne 0$이다.

$h \in I'$, $h \ne 0$이라 하고 $f = \varepsilon_\tau(h)$로 두자. $f$는 $I$의 $0$이 아닌 원소이다. $G$는 $I$의 그뢰브너 기저이므로 $\operatorname{lead}(g_i) \le \operatorname{lead}(f)$인 $i$가 있다. $f \in A$이므로 $\operatorname{lead}(f) \in \operatorname{supp} f$의 처음 $k$개의 성분은 모두 $0$이고, 성분별 순서 $\le$의 뜻에 의해 $\operatorname{lead}(g_i)$의 처음 $k$개의 성분도 모두 $0$이다. 앞에서 본 것에 의해 $g_i \in A$이므로 $i = i_l$인 $l$이 있다. $\preceq'$에 관한 선두 지수를 $\operatorname{lead}'$으로 쓰면 소거 순서 (6)의 (i)에 의해
$$
\begin{aligned}
\operatorname{lead}(g_i) &= \tau_*(\operatorname{lead}'(h_l)), \\
\operatorname{lead}(f) &= \tau_*(\operatorname{lead}'(h))
\end{aligned}
$$
이다. $\tau_*$는 앞에 $0$을 붙이는 것이므로 $\operatorname{lead}'(h_l) \le \operatorname{lead}'(h)$이다. 따라서 $(h_1, \dots, h_t)$는 $I'$의 그뢰브너 기저이다.

[[groebner-basis|그뢰브너 기저]]의 (1)에 의해 $I' = h_1P' + \cdots + h_tP'$이다. $\varepsilon_\tau$를 $P'$에서 $A$로의 환 동형사상으로 보고 양쪽의 상을 취하면, 왼쪽은 (1)에 의해 $I \cap A$이고 오른쪽은 $g_{i_1}A + \cdots + g_{i_t}A$이다.

**3의 증명.** (1)에 의해 $I \cap A = \{0\}$인 것은 정확히 $I' = \{0\}$일 때이다. $t = 0$이면 (2)에 의해 빈 열이 $I'$의 그뢰브너 기저이므로 그뢰브너 기저의 (6)의 (i)에 의해 $I' = \{0\}$이다. $t \ge 1$이면 $h_1$은 $I'$의 $0$이 아닌 원소이다.

**4의 증명.** (2)에 의해 $(h_1, \dots, h_t)$는 $I'$의 그뢰브너 기저이므로 [[reduced-groebner-basis|축소 그뢰브너 기저]]의 두 조건 (가), (나)를 확인하면 된다. 소거 순서 (6)의 (i)에 의해 $h_l$의 $\preceq'$에 관한 선두계수는 $g_{i_l}$의 선두계수와 같으므로 $1$이다. $l \ne m$이고 $\beta \in \operatorname{supp} h_m$이며 $\operatorname{lead}'(h_l) \le \beta$라 하자. 그러면 $\operatorname{lead}(g_{i_l}) = \tau_*(\operatorname{lead}'(h_l)) \le \tau_*\beta$이고 $\tau_*\beta \in \operatorname{supp} g_{i_m}$이다. $i_l \ne i_m$이므로 $G$가 (나)를 만족한다는 것과 어긋난다.

**5의 증명.** $h \in I'$이면 $f = \varepsilon_\tau(h) \in I$이다. $f$에 $f^\iota(a)$를 대응시키는 함수와 $h$에 $h^\iota(a_{k+1}, \dots, a_n)$을 대응시키는 함수는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)의 환 준동형 $P \to E$와 $P' \to E$이다. 앞의 것과 $\varepsilon_\tau$의 합성은 상수 다항식 $c$를 $\iota(c)$로, $X_i$를 $a_{k+i}$로 보내므로 같은 항목의 (6)에 의해 뒤의 것과 같다. 따라서 $h^\iota(a_{k+1}, \dots, a_n) = f^\iota(a) = 0$이다.
:::

## 예시와 반례

:::example[한 부정원만의 식을 찾기]
$P = \mathbb{Q}[X, Y]$에 사전식 순서를 주고 $I = (X^2 - Y)P + (XY - 1)P$라 합시다. $f_1 = X^2 - Y$, $f_2 = XY - 1$의 S-다항식은
$$
Yf_1 - Xf_2 = X - Y^2
$$
이고 이것을 $g$로 둡니다. $f_1 - Xg = XY^2 - Y = Yf_2$이고 $f_2 - Yg = Y^3 - 1$입니다. 그러므로 $I$는 $g$와 $Y^3 - 1$로 생성되고, 두 선두 지수 $(1, 0)$, $(0, 3)$이 [[buchberger-product-criterion|서로소]]이므로 $(X - Y^2,\ Y^3 - 1)$은 $I$의 그뢰브너 기저입니다.

$k = 1$로 두면 $X$가 없는 것은 $Y^3 - 1$ 하나입니다. 소거 정리에 의해, $f_1$과 $f_2$에 다항식을 곱해 더해서 얻을 수 있는 $Y$만의 식은 정확히 $Y^3 - 1$의 배수입니다.
:::

:::counterexample[소거 순서가 아닌 순서로 구한 그뢰브너 기저]
앞 예의 $I$에 차수 사전식 순서를 주면 $(X^2 - Y,\ XY - 1,\ Y^2 - X)$가 그뢰브너 기저입니다. 세 S-다항식을 확인하면 됩니다. 쌍 $(1, 2)$에서는 $Y(X^2 - Y) - X(XY - 1) = -Y^2 + X$이고 셋째 항으로 지워 $0$이며, 쌍 $(2, 3)$에서는 $Y(XY - 1) - X(Y^2 - X) = X^2 - Y$이고 첫째 항으로 지워 $0$입니다. 쌍 $(1, 3)$은 선두 지수가 서로소입니다.

이 열에는 $Y$만 나타나는 다항식이 하나도 없습니다. 그러나 $Y^3 - 1 \in I$이므로 $X$를 없앤 소거 아이디얼은 $\{0\}$이 아닙니다. 소거 순서라는 가정을 빼면 (2)와 (3)은 성립하지 않습니다.
:::

:::counterexample[늘어나지 않는 뒷부분]
$I = (XY - 1)P \subseteq \mathbb{Q}[X, Y]$이고 $k = 1$이라 합시다. 원소 하나인 열 $(XY - 1)$은 사전식 순서에 관한 그뢰브너 기저이고 $X$가 나타나므로 (3)에 의해 $I \cap A = \{0\}$입니다. 그래서 $Y$에 관한 조건은 하나도 없고 $Y = 0$도 $I'$의 모든 원소의 영점입니다. 그러나 $X \cdot 0 = 1$인 $X$는 어느 체에도 없습니다. (5)의 역은 성립하지 않습니다. 소거 아이디얼의 영점이 처음 연립방정식의 해의 뒷부분인지는 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$k = n$이면 소거 정리는 무엇을 말하는가?]
$A$는 상수 다항식 전체이고 $P'$은 부정원이 $0$개인 다항식환입니다. 체의 아이디얼은 $\{0\}$과 전체뿐이므로 $I \cap A$는 $\{0\}$이거나 $A$이고, $A$인 것은 정확히 $1 \in I$일 때입니다. (3)은 "$1 \in I$인 것은 정확히 $G$에 $0$이 아닌 상수 다항식이 있을 때"가 됩니다. $k = n$에서는 모든 단항식 순서가 소거 순서이므로 이것은 어떤 순서에서나 성립하고, 그뢰브너 기저의 (6)의 (ii)와 같은 말입니다.
:::

:::check[사전식 순서에 관한 그뢰브너 기저 하나로 $X_1$만 없앤 것과 $X_1$, $X_2$를 없앤 것을 모두 읽을 수 있는가?]
있습니다. 사전식 순서는 모든 $k$에 대하여 처음 $k$개의 부정원의 소거 순서이므로 같은 $G$에 $k = 1$과 $k = 2$로 (2)를 쓰면 됩니다. $G$에서 $X_1$이 없는 것을 고르고, 다시 그 가운데 $X_2$도 없는 것을 고릅니다. 처음 두 개의 부정원의 소거 순서이지만 사전식 순서가 아닌 순서로 계산했다면 $X_1$만 없애는 데에는 쓰지 못할 수 있습니다.
:::
