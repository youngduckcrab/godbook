---
title: 평면 다이어그램의 알렉산더 다항식
title_en: Alexander Polynomial of a Planar Diagram
aliases: [알렉산더 다항식, 매듭의 알렉산더 다항식, 알렉산더 아이디얼의 생성원, Alexander polynomial, Alexander polynomial of a link diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K14", "57K10"]
level: undergrad
summary: 평면 다이어그램의 면 번호를 지수로 하는 부정원의 거듭제곱을 계수로 쓰면 알렉산더 행렬의 열들을 더해 영을 만들 수 있다. 그래서 알렉산더 아이디얼은 원소 하나로 생성되고, 최저차수가 0 이고 최고차계수가 양수인 생성원을 알렉산더 다항식으로 정한다. 동치인 두 평면 다이어그램의 알렉산더 다항식은 같다.
requires: [link-diagram, link-diagram-examples, equivalence-of-link-diagrams, faces-of-a-diagram, planar-diagram, face-numbering, alexander-matrix, alexander-ideal-is-invariant, laurent-polynomial-ring, integral-domain, field, ideal, divisibility-in-integral-domains, determinant-over-a-commutative-ring, minor-ideals-over-a-domain, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "서론, p. 2; 7절, p. 24; Definition 7.6, p. 27"
    checked: original
    note: "출처는 알렉산더 번호가 있는 매듭에서 첫 번째 elementary ideal E_1 이 주 아이디얼이라는 것을 사이페르트 곡면으로 증명하고, 먼저 나온 다른 논문의 증명은 번호를 써서 알렉산더 행렬의 왼쪽 핵에서 영이 아닌 원소를 만드는 것이라고 소개한다. 이 항목은 뒤의 길을 따르되 계수를 직접 적었다. 출처는 알렉산더 다항식을 사이페르트 행렬의 행렬식 det(tV⁻ − V⁺)로 정의하고, 불변량으로서는 정수 계수 로랑 다항식환의 가역원 배를 빼고 정해진다고 적는다. 24쪽에서는 그 정의에 부호의 애매함이 남지 않는다고 적는다. 이 항목은 생성원들 가운데 하나를 최고차계수의 부호로 골라 정하므로, 대표를 고르는 방법이 다르다. 출처는 번호가 있는 다이어그램 전체에서, 이 항목은 평면 다이어그램에서 정의한다."
  - ref: boden-virtual-knot-groups
    loc: "5절, p. 16; Figure 11, p. 17"
    checked: original
    note: "출처의 그림 11 은 교차점에서 나가고 들어오는 네 변의 번호 사이의 관계를 λ_c = λ_b, λ_d = λ_a = λ_b + 1 로 적는다. 등식은 법 p 의 것이다. 네 변의 번호가 두 쌍씩 같고 그 차가 1 이라는 것이 (1)의 증명의 표에서도 나온다. 번호의 방향은 '평면 다이어그램의 면 번호' 항목의 약속을 따른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$와 변의 집합 $E_D$는 [[link-diagram|연환 다이어그램]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 평면은 [[planar-diagram|평면 다이어그램]], 변의 오른쪽 면 $\operatorname{fr}(p)$는 [[faces-of-a-diagram|다이어그램의 면]], $D$의 면 번호는 [[face-numbering|평면 다이어그램의 면 번호]]의 것이다. 알렉산더 행렬 $\mathsf{M}_D$와 그 열 $\mathbf{a}_c$, $\mathbf{d}_c$는 [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]], 알렉산더 아이디얼 $\mathfrak{f}_1(D)$는 [[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]]의 것이다. [[laurent-polynomial-ring|로랑 다항식환]] $\mathbb{Z}[t^{\pm 1}]$의 가역원은 정확히 $t^n$과 $-t^n$($n$은 정수)이고, 이 환의 두 원소가 [[divisibility-in-integral-domains|연관원]]인 것은 정확히 하나가 다른 것에 이런 가역원을 곱한 것일 때이다. $\operatorname{mindeg}$는 최저차수이다.

1. (열의 관계) $C \ne \emptyset$이고 $D$에 면 번호 $f$가 있다고 하자. 통과 $p$에 대하여 $\lambda(p) = f(\operatorname{fr}(p))$로 두고, 교차점 $c$마다 가역원 둘을
   $$
   \begin{aligned}
   \alpha_c &= t^{\lambda(\nu^{-1}(c_o))}, \\
   \beta_c &= \begin{cases}
   t^{\lambda(c_u)} & (\varepsilon_c = 1) \\
   -t^{\lambda(\nu^{-1}(c_u))} & (\varepsilon_c = -1)
   \end{cases}
   \end{aligned}
   $$
   로 정한다. 그러면 모든 $c \in C$에서
   $$
   \begin{aligned}
   &\alpha_c \mathbf{a}_c + \beta_c \mathbf{d}_c \\
   &\ = t^{\lambda(\nu^{-1}(c_o))}\mathbf{e}_{\nu^{-1}(c_o)} \\
   &\quad + t^{\lambda(\nu^{-1}(c_u))}\mathbf{e}_{\nu^{-1}(c_u)} \\
   &\quad - t^{\lambda(c_o)}\mathbf{e}_{c_o} - t^{\lambda(c_u)}\mathbf{e}_{c_u}
   \end{aligned}
   $$
   이고, 이것을 모든 교차점에서 더하면 $0$이다.
2. (주 아이디얼) $C \ne \emptyset$, $k = 0$이고 $D$에 면 번호가 있으면, $n = 2|C|$로 둘 때 $\mathsf{M}_D$는 $n \times n$ 행렬이고, 모든 $i, j \in \{1, \dots, n\}$에서
   $$
   \mathfrak{f}_1(D) = (\det \mathsf{M}_D^{(i,j)})\,\mathbb{Z}[t^{\pm 1}]
   $$
   이다. $\mathsf{M}_D^{(i,j)}$는 $i$번째 행과 $j$번째 열을 지운 소행렬이다. 모든 평면 다이어그램 $D$에서 $\mathfrak{f}_1(D)$는 주 아이디얼이다.

**알렉산더 다항식.** $D$가 평면 다이어그램이라 하자. $\mathfrak{f}_1(D) = g\,\mathbb{Z}[t^{\pm 1}]$인 $g$ 가운데, $0$이거나 최저차수가 $0$이고 최고차계수가 양수인 것이 아래 (3)에 의해 꼭 하나 있다. 이것을 $D$의 **알렉산더 다항식**(Alexander polynomial)이라 하고 $\mathsf{Al}_D$로 쓴다. 평면이 아닌 다이어그램에는 정의하지 않는다.

3. (하나로 정해진다) $D$가 평면이면 그런 $g$가 꼭 하나 있다. $\mathfrak{f}_1(D) = h\,\mathbb{Z}[t^{\pm 1}]$인 $h$ 전체는 정확히 $\mathsf{Al}_D$의 연관원 전체이다. 곧 $\mathsf{Al}_D$에 $t^n$이나 $-t^n$을 곱한 것 전체이다.
4. (불변) $D$와 $E$가 평면 다이어그램이고 $D \sim E$이면 $\mathsf{Al}_D = \mathsf{Al}_E$이다. $D$에서 $E$로 가는 움직임의 도중에 평면이 아닌 다이어그램이 나와도 된다. 따라서 $\mathsf{Al}_D \ne \mathsf{Al}_E$이면 $D$와 $E$는 동치가 아니다.
5. (교차점 없는 원) $\mathsf{Al}_{\bigcirc} = 1$이다. $C = \emptyset$이고 $k \ge 2$이면 $\mathsf{Al}_D = 0$이다. $D$가 평면이고 $C \ne \emptyset$, $k \ge 1$이면 $\mathsf{Al}_D = 0$이다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Diagrams $D = (C, \varepsilon, \nu, k)$, the set of edges $E_D$, equivalence $\sim$, planar diagrams, the right face $\operatorname{fr}(p)$ of an edge and face numberings of $D$ are as in their entries. The Alexander matrix $\mathsf{M}_D$ with its columns $\mathbf{a}_c$, $\mathbf{d}_c$ and the Alexander ideal $\mathfrak{f}_1(D)$ are as in their entries. The units of the Laurent polynomial ring $\mathbb{Z}[t^{\pm 1}]$ are exactly $t^n$ and $-t^n$ ($n$ an integer), and two elements of this ring are associates exactly when one is the other multiplied by such a unit. $\operatorname{mindeg}$ is the lowest degree.

1. (A relation among the columns) Let $C \ne \emptyset$ and suppose $D$ has a face numbering $f$. For a pass $p$ put $\lambda(p) = f(\operatorname{fr}(p))$, and for each crossing $c$ define two units
   $$
   \begin{aligned}
   \alpha_c &= t^{\lambda(\nu^{-1}(c_o))}, \\
   \beta_c &= \begin{cases}
   t^{\lambda(c_u)} & (\varepsilon_c = 1) \\
   -t^{\lambda(\nu^{-1}(c_u))} & (\varepsilon_c = -1).
   \end{cases}
   \end{aligned}
   $$
   Then for every $c \in C$
   $$
   \begin{aligned}
   &\alpha_c \mathbf{a}_c + \beta_c \mathbf{d}_c \\
   &\ = t^{\lambda(\nu^{-1}(c_o))}\mathbf{e}_{\nu^{-1}(c_o)} \\
   &\quad + t^{\lambda(\nu^{-1}(c_u))}\mathbf{e}_{\nu^{-1}(c_u)} \\
   &\quad - t^{\lambda(c_o)}\mathbf{e}_{c_o} - t^{\lambda(c_u)}\mathbf{e}_{c_u},
   \end{aligned}
   $$
   and the sum of these over all crossings is $0$.
2. (A principal ideal) If $C \ne \emptyset$, $k = 0$ and $D$ has a face numbering, then with $n = 2|C|$ the matrix $\mathsf{M}_D$ is $n \times n$, and for all $i, j \in \{1, \dots, n\}$
   $$
   \mathfrak{f}_1(D) = (\det \mathsf{M}_D^{(i,j)})\,\mathbb{Z}[t^{\pm 1}].
   $$
   Here $\mathsf{M}_D^{(i,j)}$ is the matrix with the $i$th row and the $j$th column deleted. For every planar diagram $D$, $\mathfrak{f}_1(D)$ is a principal ideal.

**Alexander polynomial.** Let $D$ be a planar diagram. By item 3 below, among the $g$ with $\mathfrak{f}_1(D) = g\,\mathbb{Z}[t^{\pm 1}]$ there is exactly one that is $0$ or has lowest degree $0$ and positive leading coefficient. It is called the **Alexander polynomial** of $D$ and written $\mathsf{Al}_D$. It is not defined for nonplanar diagrams.

3. (Exactly one) If $D$ is planar, there is exactly one such $g$. The set of all $h$ with $\mathfrak{f}_1(D) = h\,\mathbb{Z}[t^{\pm 1}]$ is exactly the set of associates of $\mathsf{Al}_D$, that is, the set of all products of $\mathsf{Al}_D$ with some $t^n$ or $-t^n$.
4. (Invariance) If $D$ and $E$ are planar diagrams and $D \sim E$, then $\mathsf{Al}_D = \mathsf{Al}_E$. Nonplanar diagrams may occur on the way from $D$ to $E$. Hence if $\mathsf{Al}_D \ne \mathsf{Al}_E$, then $D$ and $E$ are not equivalent.
5. (Circles without crossings) $\mathsf{Al}_{\bigcirc} = 1$. If $C = \emptyset$ and $k \ge 2$, then $\mathsf{Al}_D = 0$. If $D$ is planar, $C \ne \emptyset$ and $k \ge 1$, then $\mathsf{Al}_D = 0$.

For integers, the proof uses the laws accepted in (Z1) of the entry on prime numbers and in the statement of the well-ordering principle.
:::

## 직관

교차점 없는 원이 없으면 알렉산더 행렬은 정사각행렬입니다. 변도 $2|C|$개, 조건도 $2|C|$개이기 때문입니다. 열마다 합이 $0$이므로 행렬식은 $0$이고, 행을 하나 지워야 쓸 만한 수가 남습니다. 그런데 행을 하나 지우면 열이 하나 남습니다. 조건 가운데 하나가 군더더기라면 좋겠습니다.

평면이면 정말 그렇습니다. 어느 조건을 지워도 되는지 고민할 필요도 없습니다. 모든 조건을 알맞은 배로 더하면 $0$이 되고, 그 배수가 모두 가역원이기 때문입니다. 배수를 찾는 방법은 변마다 무게를 주는 것입니다. 교차점 하나의 두 조건을 섞어서, 들어오는 변에는 그 변의 무게가 더해지고 나가는 변에는 그 변의 무게가 빠지게 만듭니다. 모든 변은 한 번 나가고 한 번 들어오므로 다 더하면 상쇄됩니다. 이렇게 섞을 수 있으려면 교차점에서 만나는 네 변의 무게가 서로 맞아야 하는데, 오른쪽 면의 번호를 지수로 하는 $t$의 거듭제곱이 꼭 맞습니다.

평면이라는 가정이 하는 일은 여기까지입니다. 면 번호가 있다는 것을 보장해 줍니다. 그다음은 행들 사이와 열들 사이에 가역원 계수의 관계가 하나씩 있는 정사각행렬의 성질이고, 다이어그램을 보지 않습니다. 움직임을 하는 동안에는 평면이 아니어도 괜찮습니다. 알렉산더 아이디얼은 모든 다이어그램에서 정의되어 있고 움직임에서 바뀌지 않으니까요.

아이디얼의 생성원은 가역원 배만큼 여럿입니다. $t^2 - t + 1$과 $-t + 1 - t^{-1}$은 같은 아이디얼을 생성합니다. 많은 책이 "가역원 배를 빼고 정해진다"고 말하고 그대로 둡니다. 여기서는 등호를 마음 놓고 쓰려고 대표를 하나 정했습니다. 계산할 때는 아무 생성원이나 구한 다음, 상수항이 가장 낮은 항이 되게 $t$의 거듭제곱을 곱하고 부호를 맞추면 됩니다.

## 증명

:::idea
(1)은 교차점을 지날 때의 면 번호의 등식을 넣어 계산한다. (2)는 행의 관계와 열의 관계를 갖춘 정사각행렬에 관한 정리를 쓴다. (3)은 가역원이 $t^n$과 $-t^n$뿐이라는 데서 나온다.
:::

:::hint
$a = \nu^{-1}(c_o)$, $b = \nu^{-1}(c_u)$라 하고, 두 부호에서 $\lambda(a)$, $\lambda(b)$, $\lambda(c_o)$, $\lambda(c_u)$를 견주어 보세요. 같은 것이 두 쌍 있습니다.
:::

:::hint
열을 모두 더할 때 변 $p$의 무게 $t^{\lambda(p)}$는 어느 교차점에서 더해지고 어느 교차점에서 빠지나요?
:::

:::proof
**(1)** $a = \nu^{-1}(c_o)$, $b = \nu^{-1}(c_u)$로 줄여 쓰고 $x = f(\operatorname{fa}(c, 0))$이라 하자. 다이어그램의 면의 (3)의 표와 평면 다이어그램의 면 번호의 (5)의 (iii)에 의해 네 변의 번호는 다음과 같다.

| | $\lambda(a)$ | $\lambda(b)$ | $\lambda(c_o)$ | $\lambda(c_u)$ |
|---|---|---|---|---|
| $\varepsilon_c = 1$ | $x - 1$ | $x$ | $x$ | $x - 1$ |
| $\varepsilon_c = -1$ | $x + 1$ | $x$ | $x$ | $x + 1$ |

두 부호 모두에서 $\lambda(a) = \lambda(c_u)$이고 $\lambda(b) = \lambda(c_o)$이다.

$\varepsilon_c = 1$이면 $\alpha_c = \beta_c = t^{x-1}$이므로
$$
\begin{aligned}
&\alpha_c \mathbf{a}_c + \beta_c \mathbf{d}_c \\
&\ = t^{x-1}(\mathbf{e}_a - \mathbf{e}_{c_o}) \\
&\quad + t^{x}\mathbf{e}_b + (t^{x-1} - t^{x})\mathbf{e}_{c_o} \\
&\quad - t^{x-1}\mathbf{e}_{c_u} \\
&\ = t^{x-1}\mathbf{e}_a + t^{x}\mathbf{e}_b \\
&\quad - t^{x}\mathbf{e}_{c_o} - t^{x-1}\mathbf{e}_{c_u}
\end{aligned}
$$
이다. $\varepsilon_c = -1$이면 $\alpha_c = t^{x+1}$, $\beta_c = -t^{x}$이므로
$$
\begin{aligned}
&\alpha_c \mathbf{a}_c + \beta_c \mathbf{d}_c \\
&\ = t^{x+1}(\mathbf{e}_a - \mathbf{e}_{c_o}) \\
&\quad - t^{x+1}\mathbf{e}_{c_u} - (t^{x} - t^{x+1})\mathbf{e}_{c_o} \\
&\quad + t^{x}\mathbf{e}_b \\
&\ = t^{x+1}\mathbf{e}_a + t^{x}\mathbf{e}_b \\
&\quad - t^{x}\mathbf{e}_{c_o} - t^{x+1}\mathbf{e}_{c_u}
\end{aligned}
$$
이다. 표와 견주면 두 경우 모두 진술의 식이다. 네 변 가운데 같은 것이 있어도 계산은 그대로이다.

모든 교차점에서 더하자. 통과 $q$마다 $t^{\lambda(\nu^{-1}(q))}\mathbf{e}_{\nu^{-1}(q)}$가 한 번 더해지고 $t^{\lambda(q)}\mathbf{e}_q$가 한 번 빠진다. $\nu^{-1}$은 $P_C$의 치환이므로 더한 것 전체와 뺀 것 전체가 같고, 합은 $0$이다.

**(2)** $k = 0$이면 $|E_D| = 2|C| = n \ge 2$이고 $\mathsf{M}_D$는 $n \times n$ 행렬이다. 알렉산더 행렬과 알렉산더 가군의 3에 의해 모든 열에서 성분의 합이 $0$이다. (1)에 의해 열들에 가역원 $\alpha_c$, $\beta_c$를 곱해 더한 것이 $0$이다. $\mathbb{Z}[t^{\pm 1}]$은 정역이므로 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 (7)을 $u_i = 1$과 이 가역원들로 쓸 수 있다. 그러면 모든 $i$, $j$에서 $\det \mathsf{M}_D^{(i,j)}$가 $\delta$의 가역원 배이고 $\mathfrak{f}_1(D) = \mathfrak{d}_{n-1}(\mathsf{M}_D) = \delta\,\mathbb{Z}[t^{\pm 1}]$인 $\delta$가 있다. 가역원 배는 같은 아이디얼을 생성한다.

$D$가 평면이라 하자. $C \ne \emptyset$이고 $k = 0$이면 평면 다이어그램의 면 번호의 (4)에 의해 $D$에 면 번호가 있으므로 앞의 말에 의해 주 아이디얼이다. 그 밖의 경우에는 알렉산더 아이디얼은 불변량이다의 4에 의해 $\mathfrak{f}_1(D)$가 $\mathbb{Z}[t^{\pm 1}]$이거나 $\{0\}$이고, 이들은 $1$과 $0$이 생성하는 주 아이디얼이다.

**(3)** (2)에 의해 $\mathfrak{f}_1(D) = h\,\mathbb{Z}[t^{\pm 1}]$인 $h$가 있다. 정역의 나누어떨어짐과 기약원의 (2)에 의해, 같은 아이디얼을 생성하는 원소 전체는 $h$의 연관원 전체이고, 로랑 다항식환의 8의 (ii)에 의해 $t^n h$와 $-t^n h$($n \in \mathbb{Z}$) 전체이다. $h = 0$이면 생성원은 $0$뿐이다. $h \ne 0$이면 로랑 다항식환의 7의 (ii)에 의해 $t^n h$와 $-t^n h$의 최저차수는 $\operatorname{mindeg} h + n$이고 최고차계수는 각각 $h$의 것과 그 $-1$배이다. 따라서 최저차수가 $0$이려면 $n = -\operatorname{mindeg} h$이고, 둘 가운데 최고차계수가 양수인 것은 하나이다.

**(4)** 알렉산더 아이디얼은 불변량이다의 2에 의해 $\mathfrak{f}_1(D) = \mathfrak{f}_1(E)$이다. 이 진술에는 평면이라는 가정이 없으므로 도중의 다이어그램은 아무래도 좋다. $\mathsf{Al}$은 아이디얼로 정해지므로 같다.

**(5)** 알렉산더 아이디얼은 불변량이다의 4에 의해 아이디얼이 차례로 $\mathbb{Z}[t^{\pm 1}]$, $\{0\}$, $\{0\}$이다. $1$의 최저차수는 $0$이고 최고차계수는 $1$이다.
:::

## 예시와 반례

:::example[호프 연환의 알렉산더 다항식]
호프 연환 (O1+ U2+)(O2+ U1+)은 평면입니다. 변 $1_o$, $1_u$, $2_o$, $2_u$의 차례로 적은 알렉산더 행렬
$$
\mathsf{M}_D = \begin{pmatrix}
-1 & 0 & 1 - t & t \\
0 & 1 & -1 & 0 \\
0 & -1 & t & 1 - t \\
1 & 0 & 0 & -1
\end{pmatrix}
$$
에서 넷째 행과 넷째 열을 지웁시다.
$$
\begin{aligned}
&\det \begin{pmatrix} -1 & 0 & 1 - t \\ 0 & 1 & -1 \\ 0 & -1 & t \end{pmatrix} \\
&\quad = -(t - 1) = -t + 1
\end{aligned}
$$
최저차수는 $0$이고 최고차계수가 $-1$이므로 $-1$을 곱해 $\mathsf{Al}_D = t - 1$입니다. 첫째 행과 첫째 열을 지우면
$$
\begin{aligned}
&\det \begin{pmatrix} 1 & -1 & 0 \\ -1 & t & 1 - t \\ 0 & 0 & -1 \end{pmatrix} \\
&\quad = -(t - 1)
\end{aligned}
$$
로 역시 $t - 1$의 연관원입니다. $\bigcirc\bigcirc$의 알렉산더 다항식은 $0$이므로 두 연환은 동치가 아닙니다.
:::

:::example[세잎매듭의 면 번호와 열의 관계]
오른손 세잎매듭 O1+ U2+ O3+ U1+ O2+ U3+에서는 위 통과의 다음이 아래 통과이고 아래 통과의 다음이 위 통과입니다. 위 통과에서 나가는 세 변은 모두 오른쪽에 같은 면이 있고, 그 면의 번호를 $0$이라 하면 (1)의 표에서 $x = 0$입니다. 아래 통과에서 나가는 세 변의 번호는 모두 $-1$입니다. 따라서 모든 교차점에서 $\alpha_c = \beta_c = t^{-1}$이고, 여섯 열을 그냥 더하면 $0$이 됩니다. 알렉산더 행렬의 행의 합이 모두 $0$이라는 뜻입니다.
:::

:::counterexample[면 번호가 없을 때의 열]
가상 호프 연환 (O1+)(U1+)의 알렉산더 행렬은 변의 차례를 $1_o$, $1_u$로 하면
$$
\begin{pmatrix} 0 & 1 - t \\ 0 & t - 1 \end{pmatrix}
$$
입니다. $u \cdot 0 + v(1 - t) = 0$이려면 $v = 0$이어야 하므로 두 열을 가역원 배로 더해 $0$을 만들 수 없습니다. 이 다이어그램에는 (1)이 요구하는 면 번호가 없습니다. 소행렬도 고르게 행동하지 않습니다. 첫째 열을 지우면 $t - 1$이나 $1 - t$가 남지만 둘째 열을 지우면 $0$이 남습니다. 그래도 이 예에서 $\mathfrak{f}_1(D)$는 $t - 1$이 생성하는 주 아이디얼입니다. (2)는 면 번호가 있으면 주 아이디얼이라고 말할 뿐, 거꾸로는 말하지 않습니다.
:::

:::counterexample[대표를 고르지 않았을 때의 등호]
호프 연환에서 어떤 사람은 $-t + 1$을, 다른 사람은 $1 - t^{-1}$을 얻을 수 있습니다. 둘은 서로 다른 로랑 다항식이지만 $1 - t^{-1} = -t^{-1}(-t + 1)$이므로 연관원입니다. 계산해서 얻은 두 다항식이 다르다는 것만으로는 두 다이어그램이 동치가 아니라고 말할 수 없습니다. 먼저 (3)의 꼴로 고친 다음 견주어야 합니다.
:::

## 확인 질문

:::check[대표로 고치기]
어떤 평면 다이어그램에서 소행렬식 $3t^{-1} - t^{-2} - 1$을 얻었습니다. 알렉산더 다항식은 무엇인가요?

**답.** 최저차수는 $-2$이므로 $t^2$을 곱하면 $3t - 1 - t^2$입니다. 최고차계수가 $-1$이므로 $-1$을 곱해 $t^2 - 3t + 1$을 얻습니다.
:::

:::check[평면이 아닌 중간 단계]
$D$와 $E$는 평면이고, $D$를 $E$로 바꾸는 움직임의 열을 하나 찾았는데 셋째 다이어그램이 평면이 아니었습니다. 이 열로 $\mathsf{Al}_D = \mathsf{Al}_E$라고 결론지어도 되나요?

**답.** 됩니다. 셋째 다이어그램에는 알렉산더 다항식이 정의되지 않지만 알렉산더 아이디얼 $\mathfrak{f}_1$은 정의되어 있고, 움직임마다 같습니다. 양 끝에서 아이디얼이 같으면 거기서 읽은 다항식도 같습니다.
:::
