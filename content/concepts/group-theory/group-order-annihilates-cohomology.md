---
title: 유한군의 위수는 코호몰로지를 없앤다
title_en: The Order of a Finite Group Annihilates Its Cohomology
aliases: [위수배는 0, 코사이클의 평균, 서로소인 위수와 코호몰로지의 소멸, 유한군의 코호몰로지의 유한성, annihilation by the group order, averaging a cocycle, vanishing for coprime order]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한군 G 의 n차 코사이클을 마지막 변수에 대해 모두 더하면 그 코경계가 위수배한 코사이클이 부호를 빼고 된다. 따라서 1차부터의 모든 코호몰로지류는 G 의 위수를 곱하면 0 이다. 계수에서 위수배가 전단사이면 1차부터의 코호몰로지는 모두 사라지고, 계수가 유한생성 아벨군이면 모두 유한군이다.
requires: [group, g-module, group-cochain-complex, cohomology-groups-of-a-group, sum-over-a-finite-set-in-an-abelian-group, greatest-common-divisor, vector-space-over-a-field, finitely-generated-abelian-group, group-basic-properties, bezout-identity, order-divides-group-order, number-of-functions, subgroups-of-finitely-generated-abelian-groups, fundamental-theorem-of-finitely-generated-abelian-groups, low-degree-cocycles]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "3.1절, Theorem 3.1.2 와 (1)의 증명 p.13, (4)의 증명 p.14"
    checked: original
    note: "출처는 G 가 유한군이고 계수가 자명한 작용의 ℂ^× 이며 n = 2 인 경우에, H² 의 모든 원소의 위수가 |G| 를 나눈다는 것을 마지막 변수에 대한 곱으로 증명한다. 이 항목의 (1), (2)는 같은 방법을 모든 G-가군과 모든 n ≥ 1 로 넓힌 것이고, 부호 (−1)ⁿ 을 계산해 적는다. 출처의 (4)는 H²(G, ℂ^×) 가 유한하다는 것인데, ℂ^× 는 유한생성이 아니므로 이 항목의 (4)에 들어가지 않는다."
  - ref: class-field-theory-lean
    loc: "Functors/Corestriction.lean:304–312 (torsion_of_finite_of_neZero)"
    checked: original
    note: "출처의 보조정리는 n 이 0 이 아닐 때 |G| 가 Hⁿ(G, M) 의 모든 원소를 0 으로 만든다는 것이다. (2)와 같은 진술이다. 출처는 원소가 하나인 부분군으로 제한한 다음 여제한한 것이 |G|배라는 것으로 증명하고, 이 항목은 코사이클을 더해 바로 증명한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절, Proposition 2.7 p.18; 2.4절, Proposition 2.14 의 증명 p.21"
    checked: original
    note: "출처는 지표가 유한한 부분군으로 제한한 다음 여제한한 것이 지표를 곱한 것과 같다는 것을 적고, 그것을 원소가 하나인 부분군에 써서 유한군의 ℚ 계수 테이트 코호몰로지가 모두 0 이라는 것을 얻는다. (2)와, (3)에서 |G|배가 전단사라는 것을 쓰는 방식이 같다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 정규부분군이 아벨군인 경우의 정리와 증명, schur_zassenhaus.tex:433–490"
    checked: original
    note: "출처는 유한군의 정규부분군 N 이 아벨군이고 위수가 지표와 서로소이면 N 의 여부분군이 있고 모두 켤레라는 것을 1-cocycle 로 증명한다. 켤레라는 부분은 (3)의 (i)에서 n = 1 인 경우를 군 안의 말로 한 것에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한집합인 [[group|군]]이고 $A$가 [[g-module|G-가군]]이며 $n$이 $1$ 이상인 정수라 하자. 코사슬과 $d^n$은 [[group-cochain-complex|군의 코사슬 복합체]]의 것이고, $Z^n(G, A)$와 $H^n(G, A)$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다.

1. (마지막 변수에 대한 합) $f \in Z^n(G, A)$에 대하여 $h \in C^{n-1}(G, A)$를
   $$
   \begin{aligned}
   &h(g_1, \dots, g_{n-1}) \\
   &\quad = \sum_{x \in G} f(g_1, \dots, g_{n-1}, x)
   \end{aligned}
   $$
   로 정하면 $d^{n-1}h = (-1)^n\,|G| \cdot f$이다. $n = 1$이면 $h$는 $A$의 원소 $\sum_{x \in G} f(x)$이다.
2. (위수배) 모든 $\xi \in H^n(G, A)$에서 $|G| \cdot \xi = 0$이다.
3. (사라지는 경우) 각 $a \in A$를 $|G| \cdot a$로 보내는 함수 $A \to A$가 전단사이면 $H^n(G, A) = \{0\}$이다. 특히 다음의 경우에 $H^n(G, A) = \{0\}$이다.
   - (i) $A$가 유한집합이고 $\gcd(|G|, |A|) = 1$이다.
   - (ii) $A$의 덧셈군이 체 $k$ 위의 [[vector-space-over-a-field|벡터공간]]의 덧셈군이고, $k$에서 $|G| \cdot 1 \ne 0$이다.
4. (유한성) $A$가 [[finitely-generated-abelian-group|유한생성 아벨군]]이면 $H^n(G, A)$는 유한군이다.
:::

:::english
Let $G$ be a group that is a finite set, let $A$ be a $G$-module and let $n$ be an integer with $n \ge 1$. Cochains and $d^n$ are those of the entry on the cochain complex of a group, and $Z^n(G, A)$ and $H^n(G, A)$ are those of the entry on cohomology groups. Sums over finite sets and $\gcd$ are those of their own entries.

1. (Summing over the last variable) For $f \in Z^n(G, A)$ define $h \in C^{n-1}(G, A)$ by
   $$
   \begin{aligned}
   &h(g_1, \dots, g_{n-1}) \\
   &\quad = \sum_{x \in G} f(g_1, \dots, g_{n-1}, x).
   \end{aligned}
   $$
   Then $d^{n-1}h = (-1)^n\,|G| \cdot f$. For $n = 1$, $h$ is the element $\sum_{x \in G} f(x)$ of $A$.
2. (Multiplication by the order) $|G| \cdot \xi = 0$ for all $\xi \in H^n(G, A)$.
3. (Vanishing) If the function $A \to A$ sending each $a \in A$ to $|G| \cdot a$ is bijective, then $H^n(G, A) = \{0\}$. In particular $H^n(G, A) = \{0\}$ in the following cases.
   - (i) $A$ is a finite set and $\gcd(|G|, |A|) = 1$.
   - (ii) The additive group of $A$ is the additive group of a vector space over a field $k$, and $|G| \cdot 1 \ne 0$ in $k$.
4. (Finiteness) If $A$ is a finitely generated abelian group, then $H^n(G, A)$ is a finite group.
:::

## 직관

유한군에서는 모든 원소에 걸쳐 평균을 내는 방법이 있습니다. $1$-코사이클 $f$의 조건 $f(gx) = f(g) + g\,f(x)$를 모든 $x \in G$에 대해 더해 봅시다. $gx$는 $x$와 함께 $G$ 전체를 한 번씩 지나므로 왼쪽은 $h = \sum_x f(x)$이고, 오른쪽은 $|G| \cdot f(g) + gh$입니다. 그래서 $|G| \cdot f(g) = h - gh$이고, $|G| \cdot f$는 코경계입니다. (1)은 같은 일을 모든 차수에서 마지막 변수로 하는 것입니다.

$|G|$로 나눌 수 있는 계수에서는 $h$를 $|G|$로 나누면 $f$ 자신이 코경계가 됩니다. 그래서 (3)처럼 코호몰로지가 모두 사라집니다. 표수가 $|G|$를 나누지 않는 체 위에서 유한군의 표현이 잘 쪼개지는 것도 $|G|$로 나누어 평균을 내기 때문입니다.

나눌 수 없는 계수에서도 (2)는 남습니다. 그래서 유한군의 $1$차부터의 코호몰로지류는 위수가 모두 $|G|$의 약수이고, 계수가 유한생성이면 그런 원소가 유한 개뿐입니다.

## 증명

:::idea
코사이클 조건 $d^nf = 0$의 마지막 변수에 $x$를 넣고 모든 $x \in G$에 대해 더한다. 끝에서 둘째 항에서는 $x$를 $g_nx$로 바꾸어도 합이 그대로이고, 끝항에는 $x$가 없으므로 $|G|$배가 나온다.
:::

:::hint
$(d^nf)(g_1, \dots, g_n, x)$의 항을 $x$에 대해 더하면 앞의 $n + 1$개의 항이 $(d^{n-1}h)(g_1, \dots, g_n)$의 항이 된다.
:::

:::proof
**(1)** $g_1, \dots, g_n \in G$를 고정한다. 모든 $x \in G$에서 $(d^nf)(g_1, \dots, g_n, x) = 0$이므로
$$
\begin{aligned}
0 &= g_1f(g_2, \dots, g_n, x) \\
&\quad + \sum_{i=1}^{n-1} (-1)^i f(\dots, g_ig_{i+1}, \dots, x) \\
&\quad + (-1)^n f(g_1, \dots, g_{n-1}, g_nx) \\
&\quad + (-1)^{n+1} f(g_1, \dots, g_n)
\end{aligned}
$$
이다. $n = 1$이면 첫 줄은 $g_1f(x)$이고 둘째 줄은 빈 합이다. 이 등식을 모든 $x \in G$에 대해 더한다. 아벨군 값의 유한집합 위의 합의 (4)의 (i), (ii)에 의해 항마다 더해도 된다.

- 첫 줄의 합은 $G$-가군의 (2)에 의해 $g_1h(g_2, \dots, g_n)$이다.
- 둘째 줄의 $i$번째 항의 합은 $(-1)^i h(\dots, g_ig_{i+1}, \dots)$이다.
- $x$를 $g_nx$로 보내는 함수는 [[group-basic-properties|군의 기본 성질]]의 (10)에 의해 $G$에서 $G$로의 전단사이므로, 셋째 줄의 합은 $(-1)^n h(g_1, \dots, g_{n-1})$이다.
- 넷째 줄에는 $x$가 없으므로 그 합은 $(-1)^{n+1}\,|G| \cdot f(g_1, \dots, g_n)$이다.

앞의 세 합을 더한 것은 $(d^{n-1}h)(g_1, \dots, g_n)$의 정의의 식이다. 따라서 $0 = (d^{n-1}h)(g_1, \dots, g_n) + (-1)^{n+1}\,|G| \cdot f(g_1, \dots, g_n)$이고, 곧 $d^{n-1}h = (-1)^n\,|G| \cdot f$이다.

**(2)** $\xi = [f]$이고 $h$가 (1)의 것이면 $|G| \cdot f = d^{n-1}\bigl((-1)^nh\bigr) \in B^n(G, A)$이므로 $|G| \cdot \xi = [\,|G| \cdot f\,] = 0$이다.

**(3)** $a$를 $|G| \cdot a$로 보내는 함수를 $\mu : A \to A$라 하자. $\mu$는 전단사이다. $f \in Z^n(G, A)$이고 $h$가 (1)의 것일 때, 각 열에서의 값이 $h$의 값의 $\mu^{-1}$에 의한 값인 $h' \in C^{n-1}(G, A)$를 두면 $|G| \cdot h' = h$이다. $d^{n-1}$은 군 준동형이므로
$$
\begin{aligned}
|G| \cdot \bigl((-1)^n d^{n-1}h'\bigr) &= (-1)^n d^{n-1}h \\
&= |G| \cdot f
\end{aligned}
$$
이다. $\mu$가 단사이므로 각 열에서 값을 견주면 $f = (-1)^n d^{n-1}h' \in B^n(G, A)$이다.

(i) [[bezout-identity|베주 항등식]]에 의해 $x|G| + y|A| = 1$인 정수 $x$, $y$가 있다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 모든 $a \in A$에서 $|A| \cdot a = 0$이므로 $a = |G| \cdot (x \cdot a) = x \cdot (|G| \cdot a)$이다. 첫 등식에 의해 $\mu$는 전사이고, 둘째 등식에 의해 $|G| \cdot a = 0$이면 $a = 0$이므로 $\mu$는 단사이다.

(ii) $\lambda = |G| \cdot 1 \in k$라 하면 $|G| \cdot a = \lambda a$이다. $\lambda \ne 0$이므로 $a$를 $\lambda^{-1}a$로 보내는 함수가 $\mu$의 역함수이다.

**(4)** $\langle \{y_1, \dots, y_r\} \rangle = A$인 $A$의 원소의 열 $y_1, \dots, y_r$를 잡는다(유한생성 아벨군의 (1)의 (ii)). [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $G^n$은 유한집합이다. $\gamma \in G^n$과 $a \in A$에 대하여, $\gamma$에서의 값이 $a$이고 다른 열에서의 값이 $0$인 $n$-코사슬을 $\delta_\gamma(a)$라 하자. $\delta_\gamma : A \to C^n(G, A)$는 군 준동형이다. $1 \le j \le r$인 $j$와 $\gamma \in G^n$에 대한 $\delta_\gamma(y_j)$ 전체의 집합은 유한집합이다. 이 집합이 생성하는 부분군을 $P$라 하자. $\{a \in A : \delta_\gamma(a) \in P\}$는 모든 $y_j$를 원소로 갖는 $A$의 부분군이므로 $A$이다. 따라서 모든 $f \in C^n(G, A)$에서 $f = \sum_{\gamma \in G^n} \delta_\gamma(f(\gamma)) \in P$이고, $C^n(G, A) = P$는 유한생성 아벨군이다.

[[subgroups-of-finitely-generated-abelian-groups|유한생성 아벨군의 부분군]]의 (1)에 의해 $Z^n(G, A)$는 유한생성 아벨군이고, 유한생성 아벨군의 (4)에 의해 그 몫군 $H^n(G, A)$도 유한생성 아벨군이다. (2)에 의해 $H^n(G, A)$의 모든 원소의 위수가 유한하다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (5)에 의해 $H^n(G, A)$는 유한군이다.
:::

## 예시와 반례

:::example[위수가 서로소인 경우]
$G$가 $S_3$이고 $A = \mathbb{Z}_5$이면 $\gcd(6, 5) = 1$이므로, 작용이 무엇이든 $n \ge 1$인 모든 $n$에서 $H^n(S_3, \mathbb{Z}_5) = \{0\}$입니다. 코사슬을 하나도 적지 않고 얻은 결과입니다. $C^2(S_3, \mathbb{Z}_5)$의 원소만 해도 $5^{36}$개입니다.
:::

:::example[코사이클을 평균으로 코경계로 적기]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 덧셈군 $\mathbb{R}$에 $\sigma a = -a$로 작용한다고 합시다. $f(e) = 0$, $f(\sigma) = 3$은 $1$-코사이클입니다. (1)의 $h$는 $f(e) + f(\sigma) = 3$이고, $(d^0h)(\sigma) = -3 - 3 = -6 = -2 f(\sigma)$이므로 $d^0h = -|G| \cdot f$입니다. $h$를 $2$로 나누고 부호를 바꾼 $a = -\tfrac{3}{2}$에 대하여 $\sigma a - a = \tfrac{3}{2} + \tfrac{3}{2} = 3$이므로 $f = d^0a$입니다. 계수가 $\mathbb{Z}$이면 $-\tfrac{3}{2}$이 없어서 이 방법을 쓸 수 없고, 실제로 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 예 '원소가 둘인 군과 정수'에 의해 $f$는 코경계가 아닙니다.
:::

:::counterexample[0차에서는 성립하지 않는다]
$n = 0$이면 (2)와 (3)이 성립하지 않습니다. 원소가 둘인 군 $G$가 $\mathbb{Z}$에 자명하게 작용하면 $H^0(G, \mathbb{Z}) \cong \mathbb{Z}$이고 $2 \cdot [1] = [2] \ne 0$입니다. $\mathbb{R}$에 자명하게 작용하면 $2$배는 전단사이지만 $H^0(G, \mathbb{R}) \cong \mathbb{R}$입니다.
:::

:::counterexample[무한군의 1차 코호몰로지]
$G = (\mathbb{Z}, +)$가 $\mathbb{Z}$에 자명하게 작용하면 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $H^1(\mathbb{Z}, \mathbb{Z})$는 준동형 $\mathbb{Z} \to \mathbb{Z}$의 군입니다. 준동형 $f$는 $f(1)$로 정해지고 $f(1)$은 아무 정수나 되므로 이 군은 $\mathbb{Z}$와 동형입니다. 이 군은 무한군이고, $0$이 아닌 원소는 어떤 자연수를 곱해도 $0$이 되지 않습니다. 그래서 $G$가 유한군이라는 가정이 없으면 (4)의 결론이 성립하지 않고, (2)의 $|G|$ 자리에 어떤 자연수를 넣은 문장도 성립하지 않습니다.
:::

:::counterexample[위수배가 단사이기만 한 경우]
(3)에서 전단사를 단사로 바꿀 수 없습니다. $G = \{e, \sigma\}$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하면 $2$배는 단사이지만 $H^1(G, \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$입니다.
:::

## 확인 질문

:::check[$|G| = 6$이고 $\mathbb{Z}_4$가 $G$-가군이면, $n \ge 1$일 때 $H^n(G, \mathbb{Z}_4)$의 원소를 두 배 하면?]
$0$입니다. $\xi \in H^n(G, \mathbb{Z}_4)$이면 (2)에 의해 $6 \cdot \xi = 0$이고, 군의 코호몰로지 군의 (5)에 의해 $4 \cdot \xi = 0$이므로 $2 \cdot \xi = 6 \cdot \xi - 4 \cdot \xi = 0$입니다.
:::

:::check[(1)에서 마지막 변수 대신 모든 변수에 대해 더하면 안 되는가?]
$h$가 $n - 1$개의 변수를 갖는 코사슬이어야 $d^{n-1}h$를 $f$와 견줄 수 있습니다. 마지막 변수를 고른 까닭은 $d^n$의 식에서 $x$가 작용으로 나오지 않는 자리이기 때문입니다. 첫 변수에 대해 더하면 첫 항이 $\sum_x x\,f(g_1, \dots, g_n)$이 되어 $|G|$배가 나오지 않습니다.
:::
