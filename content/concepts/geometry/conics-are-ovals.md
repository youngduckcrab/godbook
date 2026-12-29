---
title: 이차곡선으로 된 오벌
title_en: Conics Are Ovals
aliases: [이차곡선의 오벌, 이차곡선의 중심점, conics are ovals, nucleus of a conic]
kind: theorem
field: geometry
msc: ["51E21", "51E15", "14N05"]
level: undergrad
summary: 원소가 q개인 체 위의 사영평면에서 이차곡선의 점 전체가 오벌인 것은 그 곡선을 매개화할 수 있을 때이고, 두 가지 뜻의 접선이 같다. q가 짝수이면 중심점은 섞인 항의 계수로 적힌다. 그래서 오벌은 늘 있고, q가 짝수이면 초오벌도 있다.
proof: full
requires: [set-operations, number-of-elements-is-unique, prime-power-divisors, field, characteristic-of-a-ring, order-of-a-finite-field, existence-and-uniqueness-of-finite-fields, polynomial-ring-in-several-variables, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, plane-algebraic-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, parametrization-of-a-conic, classification-of-conics, arc-in-a-projective-plane, tangents-of-an-oval]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "1절 Conics and ovals in a projective plane, Definition 5와 Proposition 6, p.5; Example 8, p.5–6; Corollary 11, p.7"
    checked: original
    note: "Proposition 6 은 비퇴화 이차곡선의 점이 q + 1 개이고 직선과 많아야 두 점에서 만난다는 것이고, Corollary 11 은 홀수 위수에서 이차곡선이 가장 큰 oval 이라는 것이다. 이 항목의 (2)에서 오벌을 얻는 방향에 해당한다. Definition 5 는 공집합이 아니고 직선을 통째로 품지 않는 이차곡선을 비퇴화라 하는데, 이 조건만으로는 점이 하나뿐인 이차곡선이 남는다('점이 하나뿐인 기약 이차곡선'). Proposition 6 의 증명은 곡선 위의 모든 점에서 기울기 벡터가 0 이 아니라는 조건을 비퇴화와 같은 것으로 쓴다. 이 항목은 매개화한다는 조건으로 진술한다. 출처는 한 점을 지나는 직선마다 나머지 교점을 찾아 점을 세고, 이 항목은 매개식을 쓴다. Example 8 은 x² − yz 의 점을 [α : α² : 1] 과 [0 : 1 : 0] 으로 적는다. 좌표의 순서만 다른 XZ − Y² 의 매개식이다. 표수가 2 이면 x² − yz 는 확인 질문의 X² + YZ 와 같은 식이다. '원소가 다섯 개인 체의 XY + YZ + ZX'의 이차곡선은 p.12 의 Theorem 16 의 증명 끝에 나오는 x₁x₂ + x₂x₃ + x₃x₁ 과 같다."
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "1절, Corollary 11 뒤의 둘째 문단, p.7"
    checked: original
    note: "짝수 위수의 평면에 점이 q + 2 개인 oval 이 있다고 적는다. (5)의 뒷부분이다. 증명은 적지 않는다."
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "1절, Proposition 3과 그 앞 문단, Example 4, p.4–5"
    checked: original
    note: "접선을 다양체와 한 점에서만 만나는 직선으로 정하고, Proposition 3 은 접공간이 기울기 벡터의 직교여공간이라고 적는다. (3)이 견주는 두 가지 접선이다. Proposition 3 에는 증명 대신 x² − yz 의 예가 붙어 있다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.5절 Codes and finite geometries, Theorem 1.10 뒤의 문단, p.19"
    checked: original
    note: "짝수 위수 n 의 사영평면에 어느 셋도 한 직선에 있지 않은 n + 2 개의 점, 곧 hyperoval 이 있다고 적는다. (5)의 뒷부분이다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 원소가 $q$개인 유한한 [[field|체]]이고 $S = k[X, Y, Z]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 이차곡선, "매개화한다", $C_0 = XZ - Y^2$은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 것이고, $\mathbf{Z}_{\mathbb{P}}(C)$는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이다. $\mathbb{P}^2(k)$의 오벌, 초오벌, 오벌의 접선은 [[arc-in-a-projective-plane|유한 사영평면의 아크와 오벌]]의 것이고, 중심점은 [[tangents-of-an-oval|오벌의 접선과 중심점]]의 것이다. 곡선의 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. $C$는 이차곡선이다. 다음이 성립한다.

1. (홀짝과 표수) $q$가 짝수인 것은 정확히 $k$의 [[characteristic-of-a-ring|표수]]가 $2$일 때이다.
2. (오벌이 되는 조건) $\mathbf{Z}_{\mathbb{P}}(C)$가 오벌인 것은 정확히 $C$를 매개화하는 $M \in GL_3(k)$가 있을 때이다. $q$가 홀수이면 이것은 $C$의 대칭행렬 $A$([[classification-of-conics|이차곡선의 분류]])가 $\operatorname{rank} A = 3$을 만족한다는 것과 같다.
3. (두 가지 접선) $\mathbf{Z}_{\mathbb{P}}(C)$가 오벌이고 $P \in \mathbf{Z}_{\mathbb{P}}(C)$이면, 직선 $\ell$이 $P$에서 오벌 $\mathbf{Z}_{\mathbb{P}}(C)$의 접선인 것은 정확히 $\ell$이 $P$에서 곡선 $C$의 접선일 때이다.
4. (중심점) $q$가 짝수이고 $\mathbf{Z}_{\mathbb{P}}(C)$가 오벌이라 하자.
   - (i) $C = aX^2 + bY^2 + cZ^2 + fYZ + gXZ + hXY$이면 $(f, g, h) \ne (0, 0, 0)$이고 중심점은 $[f : g : h]$이다. 특히 $\mathbf{Z}_{\mathbb{P}}(C_0)$의 중심점은 $[0 : 1 : 0]$이다.
   - (ii) $M$이 $C$를 매개화하면 중심점은 $M[0 : 1 : 0]$이다.
5. (있다) $\mathbf{Z}_{\mathbb{P}}(C_0)$은 $\mathbb{P}^2(k)$의 오벌이고, $q$가 짝수이면 $\mathbf{Z}_{\mathbb{P}}(C_0) \cup \{[0 : 1 : 0]\}$은 초오벌이다. 따라서 소수 $p$와 자연수 $r$에 대하여 $q = p^r$이면 점이 $q + 1$개인 아크를 갖는 위수 $q$의 유한 사영평면이 있고, $p = 2$이면 점이 $q + 2$개인 아크를 갖는 것이 있다.
:::

:::english
Let $k$ be a finite field with $q$ elements and let $S = k[X, Y, Z]$. Let $C_0 = XZ - Y^2$, and let $C$ be a conic, that is, a nonzero homogeneous polynomial of degree $2$ in $S$. The following hold.

1. (Parity and characteristic) $q$ is even if and only if $k$ has characteristic $2$.
2. (When a conic is an oval) $\mathbf{Z}_{\mathbb{P}}(C)$ is an oval if and only if some $M \in GL_3(k)$ parametrizes $C$. If $q$ is odd, this is equivalent to $\operatorname{rank} A = 3$, where $A$ is the symmetric matrix of $C$.
3. (Two kinds of tangents) If $\mathbf{Z}_{\mathbb{P}}(C)$ is an oval and $P \in \mathbf{Z}_{\mathbb{P}}(C)$, then a line $\ell$ is a tangent of the oval $\mathbf{Z}_{\mathbb{P}}(C)$ at $P$ if and only if $\ell$ is a tangent of the curve $C$ at $P$.
4. (Nucleus) Let $q$ be even and let $\mathbf{Z}_{\mathbb{P}}(C)$ be an oval.
   - (i) If $C = aX^2 + bY^2 + cZ^2 + fYZ + gXZ + hXY$, then $(f, g, h) \ne (0, 0, 0)$ and the nucleus is $[f : g : h]$. In particular the nucleus of $\mathbf{Z}_{\mathbb{P}}(C_0)$ is $[0 : 1 : 0]$.
   - (ii) If $M$ parametrizes $C$, the nucleus is $M[0 : 1 : 0]$.
5. (Existence) $\mathbf{Z}_{\mathbb{P}}(C_0)$ is an oval of $\mathbb{P}^2(k)$, and if $q$ is even then $\mathbf{Z}_{\mathbb{P}}(C_0) \cup \{[0 : 1 : 0]\}$ is a hyperoval. Hence if $q = p^r$ with $p$ a prime and $r$ a natural number, there is a finite projective plane of order $q$ having an arc with $q + 1$ points, and if $p = 2$ there is one having an arc with $q + 2$ points.
:::

## 직관

오벌은 점과 직선만으로 정한 말이고, 이차곡선은 식으로 정한 말입니다. 이 정리는 뒤의 것에서 앞의 것을 얻습니다. 이차식을 직선에 제한하면 이차 이하의 식이 되므로 직선을 통째로 품지 않는 한 근이 많아야 둘입니다. 그래서 세 점이 한 직선에 놓이지 않습니다. 점의 개수는 매개식 $[s^2 : st : t^2]$이 사영직선의 점 $q + 1$개와 하나씩 짝짓는다는 데서 나옵니다.

접선이라는 말도 두 가지로 쓰이고 있습니다. 오벌의 접선은 오벌과 한 점에서만 만나는 직선이고, 곡선의 접선은 편도함수로 적는 직선입니다. (3)은 두 말이 같은 직선을 가리킨다는 것입니다.

표수가 $2$이면 섞인 항이 하는 일이 달라집니다. $aX^2 + bY^2 + cZ^2$의 편도함수는 모두 $0$이므로 접선은 $f$, $g$, $h$만으로 정해집니다. 점 $(x, y, z)$에서의 접선의 식의 계수는 $(hy + gz, hx + fz, gx + fy)$이고, 여기에 $(f, g, h)$를 넣으면 $fgz$, $fhy$, $ghx$가 두 번씩 나와 모두 지워집니다. 어느 점에서 그은 접선이든 $[f : g : h]$를 지나는 까닭입니다.

## 증명

:::idea
오벌이라는 것은 매개화의 두 결론(점이 $q + 1$개, 세 점이 한 직선 위에 없다)을 읽은 것이다. 거꾸로 두 직선의 곱은 한 직선의 점을 모두 품으므로 오벌이 아니고, 점이 둘 이상인 기약 이차곡선은 매개화된다. 중심점은 접선의 식을 편도함수로 적어 찾는다.
:::

:::hint
$C$가 기약이 아니면 $C$는 어떤 식의 곱입니까? 그 점 전체에 한 직선 위의 서로 다른 세 점이 있습니까?
:::

:::hint
(4)에서 $P = [x : y : z]$에서의 접선의 식의 계수를 $C$의 편도함수로 적고 $(f, g, h)$를 넣어 보세요. $1 + 1 = 0$입니다.
:::

:::proof
**(1)의 증명.** [[order-of-a-finite-field|유한체의 원소 개수]]의 (1)과 (3)에 의해 $k$의 표수 $p$는 소수이고 $q = p^r$인 자연수 $r$이 있다. $p = 2$이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $2 \mid q$이다. 거꾸로 $q$가 짝수이면 $2$는 $p^r$의 양의 약수이므로 같은 항목의 (3)에 의해 $2 = p^j$인 정수 $j \ge 0$이 있다. $p^0 = 1 \ne 2$이므로 $j \ge 1$이고, (2)에 의해 $2 \le p \le p^j = 2$이므로 $p = 2$이다.

**(2)의 증명.** $M$이 $C$를 매개화하면 매개화의 (3)의 (i)과 (ii)에 의해 $\mathbf{Z}_{\mathbb{P}}(C)$는 점이 $q + 1$개이고 서로 다른 어느 세 점도 한 직선 위에 있지 않다. $\mathbb{P}^2(k)$의 위수는 $q$이므로 오벌이다.

거꾸로 $\mathbf{Z}_{\mathbb{P}}(C)$가 오벌이라 하자. $C$가 기약이 아니면 대수곡선의 (3)의 (ii)에 의해 $C$는 두 $1$차 동차다항식의 곱이고, (3)의 (i)과 (2)에 의해 $\mathbf{Z}_{\mathbb{P}}(C)$는 어떤 직선의 점을 모두 포함한다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (4)의 (iii)에 의해 직선에는 서로 다른 점이 셋 이상 있으므로 아크라는 것에 어긋난다. 따라서 $C$는 기약이다. $C$ 위에 점이 $q + 1 \ge 3$개 있으므로 매개화의 (4)에 의해 $C$를 매개화하는 $M$이 있다.

$q$가 홀수이면 (1)에 의해 표수가 $2$가 아니다. $\operatorname{rank} A = 3$이면 이차곡선의 분류의 (8)의 (i)에 의해 $C$를 매개화하는 행렬이 있고, 그런 행렬이 있으면 같은 항목의 (3)에 의해 $\operatorname{rank} A = 3$이다.

**(3)의 증명.** (2)에 의해 $C$를 매개화하는 행렬이 있으므로 매개화의 (3)의 (iii)을 쓸 수 있다. $\ell$이 $P$를 지나는 직선일 때, $\ell$이 $P$에서 곡선 $C$의 접선이면 $\ell \cap \mathbf{Z}_{\mathbb{P}}(C) = \{P\}$이고, 아니면 이 교집합은 원소가 둘이다. 두 뜻의 접선은 모두 $P$를 지나는 직선이므로 (3)이 성립한다.

**(4)의 증명.** (i) $P = [x : y : z]$가 $C$ 위의 점이라 하자. (1)에 의해 $k$에서 $1 + 1 = 0$이므로 [[formal-partial-derivatives|형식적 편도함수]]의 (1)과 (2)에 의해 $(x, y, z)$에서 $\partial_XC$, $\partial_YC$, $\partial_ZC$의 값은 차례로
$$
hy + gz,\quad hx + fz,\quad gx + fy
$$
이다. 매개화의 (3)의 (ii)에 의해 $P$는 단순점이므로, 점에서 곡선의 중복도의 (6)의 (i)에 의해 이 세 값은 모두 $0$은 아니고 이것을 차례로 $X$, $Y$, $Z$의 계수로 하는 식이 $P$에서 $C$의 접선의 식이다. 따라서 $(f, g, h) \ne (0, 0, 0)$이다. 이 식의 $(f, g, h)$에서의 값은
$$
\begin{aligned}
&f(hy + gz) + g(hx + fz) \\
&\qquad + h(gx + fy) \\
&\ = (1 + 1)(fgz + fhy + ghx) \\
&\ = 0
\end{aligned}
$$
이다. 그러므로 $C$의 점마다 그 점에서의 접선이 $[f : g : h]$를 지난다. (3)에 의해 오벌의 접선이 모두 이 점을 지나고, 오벌의 접선과 중심점의 (2)에 의해 이 점이 중심점이다. 표수가 $2$이면 $C_0 = XZ - Y^2$에서 $(f, g, h) = (0, 1, 0)$이다.

(ii) 매개화의 (3)의 (i)과 (1)에 의해 $\varphi_M$과 $\varphi_{I_3}$의 상은 차례로 $\mathbf{Z}_{\mathbb{P}}(C)$와 $\mathbf{Z}_{\mathbb{P}}(C_0)$이고, 모든 $p \in \mathbb{P}^1(k)$에서 $\varphi_M(p) = M\varphi_{I_3}(p)$이다. 따라서 $\mathbf{Z}_{\mathbb{P}}(C) = M\mathbf{Z}_{\mathbb{P}}(C_0)$이다. (i)과 오벌의 접선과 중심점의 (5)에 의해 중심점은 $M[0 : 1 : 0]$이다.

**(5)의 증명.** $I_3$이 $C_0$을 매개화하므로 (2)에 의해 $\mathbf{Z}_{\mathbb{P}}(C_0)$은 오벌이다. $q$가 짝수이면 (4)와 오벌의 접선과 중심점의 (3)에 의해 $[0 : 1 : 0]$을 더한 것이 초오벌이다. $q = p^r$이면 [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $q$개인 체 $k$가 있고, $\mathbb{P}^2(k)$가 바라는 평면이다.
:::

## 예시와 반례

:::example[원소가 다섯 개인 체의 XY + YZ + ZX]
$k = \mathbb{Z}_5$에서 $C = XY + YZ + ZX$를 봅시다. 좌표에 $0$이 있는 점 가운데 $C$ 위에 있는 것은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$뿐입니다. 좌표가 하나만 $0$이면 두 좌표의 곱 하나가 남기 때문입니다. $x = 1$이고 $y$, $z$가 $0$이 아니면 조건은 $y + z + yz = 0$, 곧 $(y + 1)(z + 1) = 1$입니다. $y + 1$은 $1$이 아니고 $0$도 될 수 없으므로 $2$, $3$, $4$이고, $z + 1$은 차례로 $3$, $2$, $4$입니다. 점은 $[1 : 1 : 2]$, $[1 : 2 : 1]$, $[1 : 3 : 3]$입니다. 모두 $6 = q + 1$개입니다.
:::

:::example[원소가 두 개인 체의 두 오벌]
$k = \mathbb{Z}_2$에서 $C_0 = XZ - Y^2$의 점은 $[1 : 0 : 0]$, $[1 : 1 : 1]$, $[0 : 0 : 1]$이고 중심점은 $[0 : 1 : 0]$입니다. $C = XY + YZ + ZX$에서는 $f = g = h = 1$이므로 중심점이 $[1 : 1 : 1]$이고, 점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$입니다. 두 오벌에 저마다의 중심점을 더하면 같은 네 점, 곧 같은 초오벌이 됩니다.
:::

:::counterexample[점이 하나뿐인 기약 이차곡선]
$\mathbb{Z}_2$ 위의 $X^2 + XY + Y^2$은 $(x, y) \ne (0, 0)$이면 값이 $1$이므로 그 위의 점은 $[0 : 0 : 1]$ 하나입니다. 한 직선을 통째로 품지도 않고 공집합도 아니지만 오벌이 아닙니다. (2)에 의해 이 곡선을 매개화하는 행렬은 없습니다.
:::

:::counterexample[점이 q + 1개인 X²]
이차곡선 $X^2$ 위의 점은 직선 $x = 0$의 점이므로 $q + 1$개입니다. 개수는 맞지만 $q + 1 \ge 3$개의 점이 모두 한 직선 위에 있어 오벌이 아닙니다. 점의 개수만으로는 오벌인지 알 수 없습니다.
:::

## 확인 질문

:::check[원소가 네 개인 체에서 $C = X^2 + YZ$의 중심점은 무엇입니까? 이 점은 $C$ 위에 있습니까?]
$(f, g, h) = (1, 0, 0)$이므로 중심점은 $[1 : 0 : 0]$입니다. $C$는 좌표의 이름을 바꾼 $C_0$이므로 매개화할 수 있습니다. $C(1, 0, 0) = 1 \ne 0$이므로 이 점은 $C$ 위에 있지 않습니다. 중심점은 언제나 오벌 밖에 있습니다.
:::

:::check[$q$가 홀수일 때 $\mathbf{Z}_{\mathbb{P}}(C_0)$에 $[0 : 1 : 0]$을 더하면 왜 아크가 되지 않습니까?]
점이 $q + 2$개가 되는데 $q$가 홀수이면 그런 아크는 없습니다. 직접 찾을 수도 있습니다. $1 \ne -1$이므로 $[1 : 1 : 1]$과 $[1 : -1 : 1]$은 $C_0$ 위의 서로 다른 두 점이고, 두 점과 $[0 : 1 : 0]$은 모두 직선 $x - z = 0$ 위에 있습니다.
:::
