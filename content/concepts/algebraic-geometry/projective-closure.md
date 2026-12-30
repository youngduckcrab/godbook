---
title: 동차화와 사영 폐포
title_en: Homogenization and the Projective Closure
aliases: [사영 폐포, 여러 변수 다항식의 동차화, projective closure, homogenization in several variables]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14N05"]
level: undergrad
summary: kⁿ 의 대수적 집합을 표준 좌표조각에 놓고 사영공간에서 폐포를 취하면, 그 소멸 아이디얼은 소멸 아이디얼의 다항식을 모두 동차화한 것으로 생성된다. 기약인 것은 기약인 것으로, 기약 성분은 기약 성분으로 옮겨진다. 생성원만 동차화하면 폐포보다 큰 집합이 나올 수 있다.
requires: [finite-set, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, divisibility-in-integral-domains, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, algebraically-closed-field, algebraic-set, vanishing-ideal, strong-nullstellensatz-over-an-arbitrary-field, interior-and-closure, homeomorphism, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, projective-space-over-a-field, homogeneous-ideal, projective-algebraic-set]
proof: full
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장, projective variety 의 예: 원뿔곡선을 세 좌표조각에서 보기 (tex/alg-geom/proj-var.tex:162–182), As ringed spaces 절의 위상의 정의 (265–273); Morphisms of varieties 장, 포물선의 예와 그림, 명제 (tex/alg-geom/quasi-proj.tex:279–315)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 사영공간의 도형을 좌표조각에서 보는 예와, 폐포를 정하는 자리스키 위상의 정의가 있다. (1)–(5)의 증명은 이 사이트의 항목들로 적었다. Morphisms of varieties 장은 포물선 y = x² 을 zy = x² 의 조각 D(z) 와 같게 놓고 그림에 더해지는 점 (0:1:0) 을 표시한다. 예 '포물선과 쌍곡선의 끝점'의 포물선과 같다. 그 뒤의 명제는 아핀 다양체가 모두 사영 다양체의 열린집합과 동형이라고 적는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절의 예의 목록, 사영공간 안의 비틀린 삼차곡선 (p.13)"
    checked: original
    note: "출처는 비틀린 삼차곡선을 세 이차식 x₀x₂ − x₁², x₀x₃ − x₁x₂, x₁x₃ − x₂² 의 공통 영점으로 적는다. (5)는 같은 곡선을 두 식으로 적힌 아핀 곡선에서 시작해 얻고, 두 식을 동차화한 것만으로는 직선이 덧붙는다는 것을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$, $S = k[X_1, \dots, X_{n+1}]$이라 하자([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]). $f_{(i)}$와 $\operatorname{tdeg}$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. $\mathbf{Z}$와 $\operatorname{Van}$은 [[algebraic-set|대수적 집합]]과 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것, $\mathbf{Z}_{\mathbb{P}}$와 $\operatorname{Van}_{\mathbb{P}}$와 $\mathbb{P}^n(k)$의 위상은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. $U = U_{n+1}$은 표준 좌표조각이고 $u = u_{n+1} : k^n \to U$는 $a$를 $[a_1 : \cdots : a_n : 1]$로 보내는 [[projective-space-over-a-field|체 위의 사영공간]]의 전단사이다. $H = \mathbb{P}^n(k) - U = \mathbf{Z}_{\mathbb{P}}(X_{n+1})$이라 하자.

**동차화.** $P$의 원소를 $S$의 원소로도 읽는다. $f \in P$, $f \ne 0$이고 $d = \operatorname{tdeg} f$일 때
$$
f^{\mathrm{h}} = \sum_{i=0}^{d} f_{(i)}X_{n+1}^{d-i} \in S
$$
를 $f$의 **동차화**(homogenization)라 한다. $n = 2$이면 [[homogenization|동차화]]의 것과 같다. 영다항식의 동차화는 정하지 않는다. $F \in S$의 $X_{n+1}$ 자리에 $1$을 대입한 것을 $F(X_1, \dots, X_n, 1) \in P$로 쓴다.

**사영 폐포.** $V$가 $k^n$의 대수적 집합일 때 $u(V)$의 $\mathbb{P}^n(k)$에서의 [[interior-and-closure|폐포]]를 $V$의 **사영 폐포**(projective closure)라 한다. 이 항목에서는 $\overline{V}$로 쓴다.

다음이 성립한다. (1)–(3)과 (4)의 (i)에서 $k$는 아무 체이다.

1. (동차화) $f, g \in P$가 $0$이 아니고 $d = \operatorname{tdeg} f$라 하자.
   - (i) $f^{\mathrm{h}}$는 $0$이 아닌 $d$차 동차다항식이고 $f^{\mathrm{h}}(X_1, \dots, X_n, 1) = f$이며 $X_{n+1} \nmid f^{\mathrm{h}}$이다. $a \in k^n$이고 $c \in k^{\times}$이면 $f^{\mathrm{h}}(ca, c) = c^df(a)$이고 $f^{\mathrm{h}}(a, 0) = f_{(d)}(a)$이다.
   - (ii) $F \in S$가 $0$이 아닌 $e$차 동차다항식이고 $\varphi = F(X_1, \dots, X_n, 1)$이면, $\varphi \ne 0$이고 $\operatorname{tdeg} \varphi \le e$이며 $F = X_{n+1}^{e - \operatorname{tdeg} \varphi}\varphi^{\mathrm{h}}$이다.
   - (iii) $(fg)^{\mathrm{h}} = f^{\mathrm{h}}g^{\mathrm{h}}$이다.
   - (iv) $f$가 $P$의 [[divisibility-in-integral-domains|기약원]]인 것은 정확히 $f^{\mathrm{h}}$가 $S$의 기약원일 때이다.
2. (폐포의 소멸 아이디얼) $V$가 $k^n$의 대수적 집합이면 $\overline{V} \cap U = u(V)$이다. $\operatorname{Van}_{\mathbb{P}}(\overline{V})$에 속하는 $0$이 아닌 동차다항식은 정확히 $j \ge 0$, $f \in \operatorname{Van}(V)$, $f \ne 0$인 $X_{n+1}^{j}f^{\mathrm{h}}$이다. 따라서 $\operatorname{Van}_{\mathbb{P}}(\overline{V})$는 $f \in \operatorname{Van}(V)$, $f \ne 0$인 $f^{\mathrm{h}}$를 모두 포함하는 가장 작은 아이디얼이다. $V = \emptyset$이면 $\overline{V} = \emptyset$이다.
3. (기약 성분) $V$가 $k^n$의 대수적 집합이라 하자.
   - (i) $V$가 [[irreducible-topological-space|기약]]인 것은 정확히 $\overline{V}$가 기약일 때이다.
   - (ii) $V_1, \dots, V_r$이 $V$의 [[irreducible-components-of-a-space|기약 성분]]을 한 번씩 늘어놓은 것이면, $\overline{V_1}, \dots, \overline{V_r}$은 $\overline{V}$의 기약 성분을 한 번씩 늘어놓은 것이다.
   - (iii) $V$에 $\overline{V}$를 대응시키는 함수는, $k^n$의 대수적 집합 전체와 $H$에 포함되는 기약 성분이 없는 $\mathbb{P}^n(k)$의 닫힌집합 전체 사이의 전단사이다. 그 역함수는 $Z$를 $u^{-1}(Z \cap U)$로 보낸다.
4. (식 하나로 적은 집합) $f \in P$이고 $f \ne 0$이라 하자.
   - (i) $V$가 $\operatorname{Van}(V) = fP$인 대수적 집합이면 $\operatorname{Van}_{\mathbb{P}}(\overline{V}) = f^{\mathrm{h}}S$이고 $\overline{V} = \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$이다.
   - (ii) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 $\mathbf{Z}(f)$의 사영 폐포는 $\mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$이다.
5. (생성원의 동차화로는 모자란다) $k$가 [[finite-set|무한집합]]이고 $n = 3$이라 하자. $X = X_1$, $Y = X_2$, $Z = X_3$, $W = X_4$로 쓴다. $C = \{(t, t^2, t^3) : t \in k\} = \mathbf{Z}(Y - X^2, Z - X^3)$의 사영 폐포는
   $$
   \overline{C} = u(C) \cup \{[0 : 0 : 1 : 0]\}
   $$
   이다. 두 식의 동차화의 공통 영점은
   $$
   \begin{aligned}
   &\mathbf{Z}_{\mathbb{P}}(YW - X^2,\ ZW^2 - X^3) \\
   &= u(C) \cup \{[0 : b : c : 0] : \\
   &\qquad (b, c) \in k^2 - \{0\}\}
   \end{aligned}
   $$
   이고 $\overline{C}$보다 크다. $Y^2 - XZ$는 $\operatorname{Van}_{\mathbb{P}}(\overline{C})$에 속하지만 $YW - X^2$과 $ZW^2 - X^3$이 $S$에서 생성하는 아이디얼에는 속하지 않는다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ and $S = k[X_1, \dots, X_{n+1}]$ be polynomial rings in several variables. The notations $f_{(i)}$ and $\operatorname{tdeg}$ are those of the item on total degree and homogeneous polynomials. The notations $\mathbf{Z}$ and $\operatorname{Van}$ are those of the items on algebraic sets and vanishing ideals, and $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$ and the topology of $\mathbb{P}^n(k)$ are those of the item on projective algebraic sets. Let $U = U_{n+1}$ be the standard affine chart and let $u = u_{n+1} : k^n \to U$ be the bijection sending $a$ to $[a_1 : \cdots : a_n : 1]$. Put $H = \mathbb{P}^n(k) - U = \mathbf{Z}_{\mathbb{P}}(X_{n+1})$.

**Homogenization.** Elements of $P$ are also read as elements of $S$. For $f \in P$ with $f \ne 0$ and $d = \operatorname{tdeg} f$, the polynomial
$$
f^{\mathrm{h}} = \sum_{i=0}^{d} f_{(i)}X_{n+1}^{d-i} \in S
$$
is called the **homogenization** of $f$. For $n = 2$ it agrees with that of the item on homogenization. The homogenization of the zero polynomial is not defined. For $F \in S$ we write $F(X_1, \dots, X_n, 1) \in P$ for the result of substituting $1$ for $X_{n+1}$.

**The projective closure.** For an algebraic set $V$ in $k^n$, the closure of $u(V)$ in $\mathbb{P}^n(k)$ is called the **projective closure** of $V$. In this item we write $\overline{V}$ for it.

The following hold. In (1)–(3) and in (i) of (4), $k$ is an arbitrary field.

1. (Homogenization) Let $f, g \in P$ be nonzero and let $d = \operatorname{tdeg} f$.
   - (i) $f^{\mathrm{h}}$ is a nonzero homogeneous polynomial of degree $d$, $f^{\mathrm{h}}(X_1, \dots, X_n, 1) = f$, and $X_{n+1} \nmid f^{\mathrm{h}}$. If $a \in k^n$ and $c \in k^{\times}$, then $f^{\mathrm{h}}(ca, c) = c^df(a)$ and $f^{\mathrm{h}}(a, 0) = f_{(d)}(a)$.
   - (ii) If $F \in S$ is a nonzero homogeneous polynomial of degree $e$ and $\varphi = F(X_1, \dots, X_n, 1)$, then $\varphi \ne 0$, $\operatorname{tdeg} \varphi \le e$ and $F = X_{n+1}^{e - \operatorname{tdeg} \varphi}\varphi^{\mathrm{h}}$.
   - (iii) $(fg)^{\mathrm{h}} = f^{\mathrm{h}}g^{\mathrm{h}}$.
   - (iv) $f$ is irreducible in $P$ if and only if $f^{\mathrm{h}}$ is irreducible in $S$.
2. (The vanishing ideal of the closure) If $V$ is an algebraic set in $k^n$, then $\overline{V} \cap U = u(V)$. The nonzero homogeneous polynomials belonging to $\operatorname{Van}_{\mathbb{P}}(\overline{V})$ are exactly the $X_{n+1}^{j}f^{\mathrm{h}}$ with $j \ge 0$, $f \in \operatorname{Van}(V)$ and $f \ne 0$. Hence $\operatorname{Van}_{\mathbb{P}}(\overline{V})$ is the smallest ideal containing all $f^{\mathrm{h}}$ with $f \in \operatorname{Van}(V)$ and $f \ne 0$. If $V = \emptyset$, then $\overline{V} = \emptyset$.
3. (Irreducible components) Let $V$ be an algebraic set in $k^n$.
   - (i) $V$ is irreducible if and only if $\overline{V}$ is irreducible.
   - (ii) If $V_1, \dots, V_r$ lists the irreducible components of $V$ once each, then $\overline{V_1}, \dots, \overline{V_r}$ lists the irreducible components of $\overline{V}$ once each.
   - (iii) The map sending $V$ to $\overline{V}$ is a bijection between the algebraic sets in $k^n$ and the closed subsets of $\mathbb{P}^n(k)$ none of whose irreducible components is contained in $H$. Its inverse sends $Z$ to $u^{-1}(Z \cap U)$.
4. (Sets given by one equation) Let $f \in P$ with $f \ne 0$.
   - (i) If $V$ is an algebraic set with $\operatorname{Van}(V) = fP$, then $\operatorname{Van}_{\mathbb{P}}(\overline{V}) = f^{\mathrm{h}}S$ and $\overline{V} = \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$.
   - (ii) If $k$ is algebraically closed, then the projective closure of $\mathbf{Z}(f)$ is $\mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$.
5. (Homogenizing generators is not enough) Let $k$ be infinite and let $n = 3$. Write $X = X_1$, $Y = X_2$, $Z = X_3$, $W = X_4$. The projective closure of $C = \{(t, t^2, t^3) : t \in k\} = \mathbf{Z}(Y - X^2, Z - X^3)$ is
   $$
   \overline{C} = u(C) \cup \{[0 : 0 : 1 : 0]\}.
   $$
   The set of common zeros of the homogenizations of the two equations is
   $$
   \begin{aligned}
   &\mathbf{Z}_{\mathbb{P}}(YW - X^2,\ ZW^2 - X^3) \\
   &= u(C) \cup \{[0 : b : c : 0] : \\
   &\qquad (b, c) \in k^2 - \{0\}\},
   \end{aligned}
   $$
   which is larger than $\overline{C}$. The polynomial $Y^2 - XZ$ belongs to $\operatorname{Van}_{\mathbb{P}}(\overline{C})$ but not to the ideal of $S$ generated by $YW - X^2$ and $ZW^2 - X^3$.
:::

## 직관

$k^n$의 도형을 사영공간에 놓으면 무한히 먼 곳에 있는 점이 빠져 있을 수 있습니다. 사영 폐포는 도형이 뻗어 나가는 방향의 끝점을 채워 넣은 것입니다. 포물선 $Y = X^2$은 위로 뻗으므로 점 $[0 : 1 : 0]$ 하나가 더해지고, 쌍곡선 $XY = 1$은 두 축 방향으로 뻗으므로 점 둘이 더해집니다.

식으로는 동차화가 이 일을 합니다. $f^{\mathrm{h}}$에 $X_{n+1} = 0$을 넣으면 $f$의 가장 높은 차수의 부분만 남습니다. 좌표가 아주 큰 곳에서는 가장 높은 차수의 부분이 $f$의 값을 이끈다는 생각과 맞습니다.

식이 여럿이면 조심해야 합니다. 두 식을 결합할 때 높은 차수의 부분이 서로 지워지면, 처음 두 식의 높은 차수의 부분만 보아서는 알 수 없는 조건이 새로 나옵니다. $Y = X^2$과 $Z = X^3$에서 $Y^2 = X \cdot X^3 = XZ$가 나오는데, 이 이차식은 무한히 먼 곳에서 $Y = 0$을 요구합니다. 두 식만 동차화하면 이 요구가 빠집니다. 그래서 (2)는 생성원이 아니라 소멸 아이디얼의 모든 다항식을 동차화합니다.

## 증명

:::idea
동차다항식 $F$와 $X_{n+1} = 1$을 넣은 다항식 $\varphi$를 견주어 본다. $U$의 점에서는 둘의 값이 같고, $\varphi$를 알면 $F$는 $X_{n+1}$의 거듭제곱만 빼고 정해진다. 폐포의 소멸 아이디얼은 $u(V)$의 소멸 아이디얼과 같으므로, $\operatorname{Van}(V)$의 말로 바로 옮겨진다. 기약에 관한 것은 위상만으로 나온다: 기약인 집합의 폐포는 기약이고, 기약인 집합의 공집합이 아닌 열린 부분은 조밀하다.
:::

:::hint
$F(a, 1)$과 $\varphi(a)$는 어떤 관계입니까? $F(u(a)) = 0$은 $\varphi$의 말로 무엇입니까?
:::

:::hint
$fg$의 동차화를 구할 때, $f^{\mathrm{h}}g^{\mathrm{h}}$에 $X_{n+1} = 1$을 넣어 (1)의 (ii)를 쓰면 계산이 필요 없습니다. 차수만 보면 됩니다.
:::

:::hint
(4)의 (ii)에서는 $\varphi^m = fa$를 동차화해 보세요.
:::

:::proof
**1의 증명.** (i) $f_{(i)}X_{n+1}^{d-i}$는 $d$차 동차다항식이므로 그 합 $f^{\mathrm{h}}$도 그렇다. $X_{n+1} = 1$을 대입하면 $f_{(0)} + \cdots + f_{(d)} = f$이고, 특히 $f^{\mathrm{h}} \ne 0$이다. $X_{n+1}$에 $0$을 대입하면 $f_{(d)} \ne 0$이므로 $X_{n+1} \nmid f^{\mathrm{h}}$이고 $f^{\mathrm{h}}(a, 0) = f_{(d)}(a)$이다. 전체 차수와 동차다항식의 (5)의 (i)에 의해 $f^{\mathrm{h}}(ca, c) = c^df^{\mathrm{h}}(a, 1) = c^df(a)$이다.

(ii) 전체 차수와 동차다항식의 (5)의 (ii)에 의해 $\varphi \ne 0$이고, 지수 $\rho$의 $\varphi$의 계수는 $|\rho| \le e$일 때 $F$에서 $X_1^{\rho_1} \cdots X_n^{\rho_n}X_{n+1}^{e - |\rho|}$의 계수이며 $|\rho| > e$이면 $0$이다. $F$는 $e$차 동차다항식이므로 $F$의 단항식은 모두 이 꼴이다. 따라서 $m = \operatorname{tdeg} \varphi$라 하면 $m \le e$이고
$$
\begin{aligned}
F &= \sum_{i=0}^{m} \varphi_{(i)}X_{n+1}^{e-i} \\
&= X_{n+1}^{e-m}\varphi^{\mathrm{h}}
\end{aligned}
$$
이다.

(iii) $P$는 정역이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) $fg \ne 0$이고 $\operatorname{tdeg}(fg) = \operatorname{tdeg} f + \operatorname{tdeg} g$이다(전체 차수와 동차다항식의 (3)의 (iii)). $F = f^{\mathrm{h}}g^{\mathrm{h}}$는 차수가 $\operatorname{tdeg}(fg)$인 $0$이 아닌 동차다항식이고 $X_{n+1} = 1$을 넣으면 $fg$이다. (ii)에 의해 $F = (fg)^{\mathrm{h}}$이다.

(iv) $P$와 $S$의 가역원은 $0$이 아닌 상수이다(여러 변수의 다항식환이 물려받는 성질의 (1)). $f$가 $0$이 아닌 상수인 것은 정확히 $d = 0$일 때이고, 이는 $f^{\mathrm{h}}$가 $0$이 아닌 상수인 것과 같다. $d \ge 1$이라 하자. $f = gh$이고 $g$, $h$가 상수가 아니면 $f^{\mathrm{h}} = g^{\mathrm{h}}h^{\mathrm{h}}$이고 두 인수는 상수가 아니다. 거꾸로 $f^{\mathrm{h}} = GG'$이고 $G$, $G'$이 상수가 아니라 하자. [[homogenization|동차화]]의 (4)에 의해 $G$와 $G'$은 동차다항식이다. $X_{n+1} \nmid f^{\mathrm{h}}$이므로 $X_{n+1} \nmid G$이고, (ii)에 의해 $G$는 $g = G(X_1, \dots, X_n, 1)$의 동차화이다. $G$의 차수가 $1$ 이상이므로 $\operatorname{tdeg} g \ge 1$이다. $G'$에서 얻은 $g'$도 상수가 아니고 $f = gg'$이다.

**2의 증명.** 사영 대수적 집합과 자리스키 위상의 (4)에 의해 $u(V)$는 $U$에서 닫혀 있으므로 $u(V) = Z \cap U$인 $\mathbb{P}^n(k)$의 닫힌집합 $Z$가 있다. $\overline{V} \subseteq Z$이므로 $u(V) \subseteq \overline{V} \cap U \subseteq Z \cap U = u(V)$이다. 같은 항목의 (3)의 (iii)에 의해 $\operatorname{Van}_{\mathbb{P}}(\overline{V}) = \operatorname{Van}_{\mathbb{P}}(u(V))$이다. $F \in S$가 $0$이 아닌 $e$차 동차다항식이고 $\varphi = F(X_1, \dots, X_n, 1)$이면, $a \in k^n$에서 $F(a, 1) = \varphi(a)$이므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)) $F \in \operatorname{Van}_{\mathbb{P}}(u(V))$인 것은 정확히 $\varphi \in \operatorname{Van}(V)$일 때이다. 이때 (1)의 (ii)에 의해 $F = X_{n+1}^{j}\varphi^{\mathrm{h}}$이다. 거꾸로 $X_{n+1}^{j}f^{\mathrm{h}}$에 $X_{n+1} = 1$을 넣으면 $f$이므로, $f \in \operatorname{Van}(V)$이면 이것은 $\operatorname{Van}_{\mathbb{P}}(\overline{V})$에 속한다. $\operatorname{Van}_{\mathbb{P}}(\overline{V})$는 동차 아이디얼이므로 그 원소는 자신에 속하는 동차다항식의 합이고, 따라서 $f^{\mathrm{h}}$들을 포함하는 아이디얼은 $\operatorname{Van}_{\mathbb{P}}(\overline{V})$를 포함한다. $V = \emptyset$이면 $u(V) = \emptyset$이고 그 폐포는 공집합이다.

**3의 증명.** (i) $u : k^n \to U$는 위상동형사상이므로(사영 대수적 집합과 자리스키 위상의 (4)) $V$가 기약인 것은 $u(V)$가 기약인 것과 같고, 이는 그 폐포가 기약인 것과 같다([[irreducible-topological-space|기약인 위상공간]]의 (5), (3)).

(ii) $V = V_1 \cup \cdots \cup V_r$이므로 $u(V)$는 $u(V_1), \dots, u(V_r)$의 합집합이다. $\overline{V_1} \cup \cdots \cup \overline{V_r}$은 $u(V)$를 포함하는 닫힌집합이고 $\overline{V}$에 포함되므로 $\overline{V}$와 같다. 각 $V_i$는 $k^n$에서 닫혀 있고 기약이므로([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (1)) (i)에 의해 $\overline{V_i}$는 기약인 닫힌집합이다. $\overline{V_i} \subseteq \overline{V_j}$이면 $U$와의 교집합을 취해 (2)에 의해 $V_i \subseteq V_j$이고 $i = j$이다. [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)에 의해 이들은 $\overline{V}$의 기약 성분이다.

(iii) (2)에 의해 $u^{-1}(\overline{V} \cap U) = V$이므로 이 함수는 단사이다. (ii)에서 $\overline{V_i}$는 공집합이 아닌 $u(V_i)$를 포함하므로 $H$에 포함되지 않는다. $Z$가 $H$에 포함되는 기약 성분이 없는 닫힌집합이라 하고 $V = u^{-1}(Z \cap U)$라 하자. 사영 대수적 집합과 자리스키 위상의 (4)에 의해 $V$는 대수적 집합이고, $u(V) = Z \cap U \subseteq Z$이므로 $\overline{V} \subseteq Z$이다. $Z_1$이 $Z$의 기약 성분이면 $Z_1 \cap U \ne \emptyset$이므로 $Z_1$은 $Z_1 \cap U$의 폐포에 포함되고(기약인 위상공간의 (4)), 따라서 $\overline{V}$에 포함된다. $Z$는 기약 성분의 합집합이므로(사영 대수적 집합과 자리스키 위상의 (6)) $Z = \overline{V}$이다.

**4의 증명.** (i) $\operatorname{Van}(V)$의 $0$이 아닌 원소는 $fa$($a \in P$, $a \ne 0$)이고 $(fa)^{\mathrm{h}} = f^{\mathrm{h}}a^{\mathrm{h}}$이다. (2)에 의해 $\operatorname{Van}_{\mathbb{P}}(\overline{V})$의 동차다항식은 모두 $f^{\mathrm{h}}S$에 속하고, $f^{\mathrm{h}} \in \operatorname{Van}_{\mathbb{P}}(\overline{V})$이다. 따라서 $\operatorname{Van}_{\mathbb{P}}(\overline{V}) = f^{\mathrm{h}}S$이다. $\overline{V}$는 닫혀 있으므로 $\overline{V} = \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}}S) = \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$이다(사영 대수적 집합과 자리스키 위상의 (3)의 (iii), (1)의 (i)).

(ii) $V = \mathbf{Z}(f)$라 하자. $f \in \operatorname{Van}(V)$이므로 $f^{\mathrm{h}} \in \operatorname{Van}_{\mathbb{P}}(\overline{V})$이고 $\overline{V} \subseteq \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$이다. $p \in \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$라 하자. $\varphi \in \operatorname{Van}(V)$, $\varphi \ne 0$이면 [[strong-nullstellensatz-over-an-arbitrary-field|아무 체 위의 강한 영점정리]]의 (4)에 의해 $\varphi^m = fa$인 $m \ge 1$과 $a \in P$가 있고, $a \ne 0$이다. (1)의 (iii)에 의해 $(\varphi^{\mathrm{h}})^m = f^{\mathrm{h}}a^{\mathrm{h}}$이므로 $\varphi^{\mathrm{h}}(p) = 0$이다. (2)에 의해 $\operatorname{Van}_{\mathbb{P}}(\overline{V})$의 모든 동차다항식이 $p$에서 $0$이므로 $p \in \mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(\overline{V})) = \overline{V}$이다.

**5의 증명.** $C = \mathbf{Z}(Y - X^2, Z - X^3)$은 분명하다. $YW - X^2$과 $ZW^2 - X^3$은 두 식의 동차화이다. 그 공통 영점 $[x : y : z : w]$에서 $w \ne 0$이면 $w = 1$인 대표를 잡아 $C$의 점을 얻고, $w = 0$이면 $x = 0$이다. 거꾸로 $x = w = 0$인 점은 모두 공통 영점이다. 이 집합은 닫혀 있고 $u(C)$를 포함하므로 $\overline{C}$를 포함한다.

$Q = Y^2 - XZ$는 $(t, t^2, t^3, 1)$에서 $t^4 - t \cdot t^3 = 0$이므로 $\operatorname{Van}_{\mathbb{P}}(\overline{C})$에 속한다. $[0 : b : c : 0] \in \overline{C}$이면 $b^2 = 0$이므로 이 점은 $[0 : 0 : 1 : 0]$이다. 거꾸로 이 점이 $\overline{C}$에 속함을 보이자. $F \in \operatorname{Van}_{\mathbb{P}}(\overline{C})$가 $e$차 동차다항식이라 하고 $G = F(X_1^2X_2, X_1X_2^2, X_2^3, X_1^3) \in k[X_1, X_2]$라 하자. $s \ne 0$이면
$$
\begin{aligned}
&(s^2t, st^2, t^3, s^3) \\
&= s^3 \cdot (t/s, (t/s)^2, (t/s)^3, 1)
\end{aligned}
$$
이므로 $G(s, t) = 0$이다. 따라서 $X_1G$는 $k^2$의 모든 점에서 $0$이고, $k$가 무한집합이므로 $X_1G = 0$, 곧 $G = 0$이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)). $F(0, 0, 1, 0) = G(0, 1) = 0$이므로 $[0 : 0 : 1 : 0] \in \mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(\overline{C})) = \overline{C}$이다. (2)에 의해 $\overline{C} \cap U = u(C)$이므로 $\overline{C}$는 진술의 집합이다.

$[0 : 1 : 0 : 0]$은 두 동차화의 공통 영점이므로 두 식이 생성하는 아이디얼의 원소는 $(0, 1, 0, 0)$에서 모두 $0$이다. $Q(0, 1, 0, 0) = 1$이므로 $Q$는 그 아이디얼에 속하지 않고, 이 점은 $\overline{C}$에 속하지 않는다.
:::

## 예시와 반례

:::example[포물선과 쌍곡선의 끝점]
$k$가 대수적으로 닫힌 체이고 $n = 2$라 합시다. $f = X_2 - X_1^2$이면 $f^{\mathrm{h}} = X_2X_3 - X_1^2$이고, $x_3 = 0$이면 $x_1 = 0$이므로 포물선의 사영 폐포에는 $[0 : 1 : 0]$ 하나가 더해집니다. $g = X_1X_2 - 1$이면 $g^{\mathrm{h}} = X_1X_2 - X_3^2$이고, 더해지는 점은 $[1 : 0 : 0]$과 $[0 : 1 : 0]$입니다. 모두 $f_{(2)} = -X_1^2$, $g_{(2)} = X_1X_2$의 영점입니다.
:::

:::example[무한히 먼 곳에만 있는 성분]
$Z = \mathbf{Z}_{\mathbb{P}}(X_1X_3) \subseteq \mathbb{P}^2(k)$이고 $k$가 무한집합이라 합시다. $Z$는 직선 $\mathbf{Z}_{\mathbb{P}}(X_1)$과 $H = \mathbf{Z}_{\mathbb{P}}(X_3)$의 합집합입니다. $u^{-1}(Z \cap U)$는 $k^2$의 직선 $X_1 = 0$이고 그 사영 폐포는 $\mathbf{Z}_{\mathbb{P}}(X_1)$뿐입니다. $H$는 $k^2$에서 보이지 않으므로 되살아나지 않습니다. (3)의 (iii)에서 $H$에 포함되는 성분이 없다고 한 까닭입니다.
:::

:::counterexample[실수 위에서 두 점을 식 하나로 적기]
$k = \mathbb{R}$, $n = 2$이고 $f = X_2^2 + X_1^2(X_1 - 1)^2$이라 합시다. $\mathbf{Z}(f) = \{(0, 0), (1, 0)\}$은 유한집합이므로 그 사영 폐포는 두 점 $[0 : 0 : 1]$, $[1 : 0 : 1]$입니다. 그런데
$$
f^{\mathrm{h}} = X_2^2X_3^2 + X_1^2(X_1 - X_3)^2
$$
은 $[0 : 1 : 0]$에서도 $0$입니다. (4)의 (ii)에서 $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(5)의 $C$에서 $Y^2 - XZ$를 $k[X, Y, Z]$의 두 다항식 $Y - X^2$과 $Z - X^3$으로 나타내 보세요. 동차화하면 왜 같은 일이 되지 않습니까?]
$Y^2 - XZ = (Y + X^2)(Y - X^2) - X(Z - X^3)$입니다. 오른쪽의 두 항은 모두 $4$차인데 $X^4$이 지워져 합은 $2$차입니다. 동차화하면 $4$차의 등식이 되어 $W^2(Y^2 - XZ) = (YW + X^2)(YW - X^2) - X(ZW^2 - X^3)$입니다. 아이디얼에 속하는 것은 $W^2$을 곱한 것이고, $W^2$을 떼어 낼 수는 없습니다.
:::

:::check[$V = k^n$이고 $k$가 무한집합이면 $\overline{V}$는 무엇입니까? $k$가 유한집합이면 어떻습니까?]
무한집합이면 $\operatorname{Van}(k^n) = \{0\}$이므로 (2)에 의해 $\operatorname{Van}_{\mathbb{P}}(\overline{V}) = \{0\}$이고 $\overline{V} = \mathbb{P}^n(k)$입니다. 유한집합이면 $u(k^n) = U$는 유한집합이라 이미 닫혀 있으므로 $\overline{V} = U$이고, $n \ge 1$이면 $\mathbb{P}^n(k)$보다 작습니다.
:::
