---
title: 세잎매듭은 자명하지 않다
title_en: The Trefoil Is Not Trivial
aliases: [세잎매듭의 색칠, 8자 매듭의 색칠, 호프 연환의 색칠, 색칠의 수의 예, colorings of the trefoil, colorings of the figure-eight knot, colorings of the Hopf link]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 앞에서 정한 다섯 다이어그램의 색칠을 모두 구한다. 3-색칠로 세잎매듭이, 5-색칠로 8자 매듭이 풀리지 않음을 알 수 있고, 둘은 서로 동치도 아니다. 호프 연환은 떨어진 두 원과 다르다. 거울상과 가상 세잎매듭에서는 색칠의 수로 가르지 못하는 것도 본다.
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, integers-modulo-n, group, number-groups, greatest-common-divisor, prime-number, torsion-subsets-of-abelian-groups, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams, fox-coloring, quandle, quandle-coloring, colorings-are-invariant]
proof: full
sources:
  - ref: przytycki-3-coloring
    loc: "Fig. 1.3 바로 뒤의 문단과 Exercise 1.3, p. 4; Corollary 2.3 (i)과 Fig. 2.2, p. 12"
    checked: original
    note: "출처는 자명한 매듭의 3-색칠은 자명한 것 셋뿐이고 세잎매듭에는 자명하지 않은 3-색칠이 있으므로 세잎매듭이 자명하지 않다고 한다(4쪽 첫 문단). Exercise 1.3 은 세잎매듭과 8자 매듭의 3-색칠의 수를 구해 둘이 다름을 보이라는 문제이고, Corollary 2.3 (i)은 8자 매듭의 5-색칠이 25개라는 것에서 자명하지 않다는 결론을 얻는다. Fig. 2.2 에는 색 0, 1, 3, 4 를 쓰는 8자 매듭의 5-색칠이 그려져 있고, 예시 '8자 매듭의 5-색칠 하나'와 같은 대상이다. (5)의 처음 세 결론이 이것들과 겹친다. 이 항목은 다섯 다이어그램에서 모든 아벨군의 색칠을 한꺼번에 구한다."
  - ref: przytycki-trieste-look
    loc: "p. 10의 첫 문단과 Exercise 1.6; Example 2.4 (i)과 Fig. 2.5, p. 23"
    checked: original
    note: "같은 저자의 다른 해설에 있는 같은 예이다. Example 2.4 는 매듭 5_2 의 7-색칠도 센다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
다섯 다이어그램의 이름과 코드는 [[link-diagram-examples|다이어그램의 예]]의 것이고, $\bigcirc$는 [[link-diagram|연환 다이어그램]]의 것이다. $\operatorname{Fox}_n(D)$와 자명한 색칠은 [[fox-coloring|폭스 n-색칠]], $\operatorname{Di}(A)$는 [[quandle|퀀들]], $\operatorname{QC}_Q(D)$는 [[quandle-coloring|퀀들 색칠]]의 것이다. 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 거울상 $D^-$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다. 교차점이 없는 원이 둘인 다이어그램을 $\bigcirc\bigcirc$로 쓴다.

$A$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $x, d \in A$라 하자. 아래 표는 다이어그램 $D$마다 정수 $q$ 하나와, $E_D$에서 $A$로의 함수 $\lambda_{x,d}$ 하나를 정한다. $1_o$는 통과 $1_o$에서 나가는 변을 뜻하고 다른 것도 같다.

| 다이어그램 | $q$ | $\lambda_{x,d}$의 값 |
|---|---|---|
| 오른손 세잎매듭 | $3$ | $3_u$, $1_o$에서 $x$; $2_u$, $3_o$에서 $x + d$; $1_u$, $2_o$에서 $x - d$ |
| 8자 매듭 | $5$ | $3_u$, $1_o$에서 $x$; $4_u$, $2_o$에서 $x + d$; $2_u$, $3_o$에서 $x + 2d$; $1_u$, $4_o$에서 $x - d$ |
| 호프 연환 | $2$ | $2_u$, $1_o$에서 $x$; $1_u$, $2_o$에서 $x + d$ |
| 가상 세잎매듭 | $1$ | 네 변 모두에서 $x$ |
| 가상 호프 연환 | $2$ | $1_o$에서 $x$; $1_u$에서 $x + d$ |

다음이 성립한다.

1. (색칠 전체) $D$가 표의 다이어그램이고 $q$가 그 정수이면, $qd = 0$인 쌍 $(x, d) \in A \times A$에 $\lambda_{x,d}$를 대응시키는 함수는 그런 쌍 전체의 집합에서 $\operatorname{QC}_{\operatorname{Di}(A)}(D)$로의 [[injective-surjective-bijective|전단사]]이다.
2. (개수) $n$이 자연수이면 $|\operatorname{Fox}_n(D)| = n \cdot \gcd(n, q)$이다.
3. (자명하지 않은 색칠이 있을 때) $D$에 자명하지 않은 $n$-색칠이 있는 것은, 오른손 세잎매듭에서는 정확히 $3 \mid n$일 때, 8자 매듭에서는 정확히 $5 \mid n$일 때, 호프 연환과 가상 호프 연환에서는 정확히 $2 \mid n$일 때이다. 가상 세잎매듭에는 어느 $n$에서도 없다.
4. (견줄 값) $|\operatorname{Fox}_n(\bigcirc)| = n$이고 $|\operatorname{Fox}_n(\bigcirc\bigcirc)| = n^2$이다.
5. (동치가 아닌 것)
   - (i) 오른손 세잎매듭의 다이어그램은 $\bigcirc$와 동치가 아니다. 그 거울상도 $\bigcirc$와 동치가 아니다.
   - (ii) 8자 매듭의 다이어그램은 $\bigcirc$와 동치가 아니다.
   - (iii) 8자 매듭의 다이어그램은 오른손 세잎매듭의 다이어그램과도, 그 거울상과도 동치가 아니다.
   - (iv) 호프 연환의 다이어그램과 가상 호프 연환의 다이어그램은 둘 다 $\bigcirc\bigcirc$와 동치가 아니다.
   - (v) 호프 연환의 다이어그램은 가상 호프 연환의 다이어그램과 동치가 아니다.
6. (폭스 색칠이 가르지 못하는 것) 모든 자연수 $n$에서 다음이 성립한다. 가상 세잎매듭과 $\bigcirc$의 $n$-색칠의 수가 같다. 호프 연환과 가상 호프 연환의 $n$-색칠의 수가 같다. 모든 다이어그램 $D$에서 $D$와 $D^-$의 $n$-색칠의 수가 같다.
:::

:::english
The names and codes of the five diagrams are those of the entry on examples of diagrams, and $\bigcirc$ is as in the entry on link diagrams. $\operatorname{Fox}_n(D)$ and trivial colorings are as in the entry on Fox $n$-colorings, $\operatorname{Di}(A)$ as in the entry on quandles, and $\operatorname{QC}_Q(D)$ as in the entry on quandle colorings. Equivalence $\sim$ and the mirror image $D^-$ are as in their entries. The diagram consisting of two circles without crossings is written $\bigcirc\bigcirc$.

Let $A$ be an abelian group written additively and $x, d \in A$. For each diagram $D$ the table below gives an integer $q$ and a function $\lambda_{x,d}$ from $E_D$ to $A$. Here $1_o$ means the edge leaving the pass $1_o$, and similarly for the others.

| diagram | $q$ | values of $\lambda_{x,d}$ |
|---|---|---|
| right-handed trefoil | $3$ | $x$ at $3_u$, $1_o$; $x + d$ at $2_u$, $3_o$; $x - d$ at $1_u$, $2_o$ |
| figure-eight knot | $5$ | $x$ at $3_u$, $1_o$; $x + d$ at $4_u$, $2_o$; $x + 2d$ at $2_u$, $3_o$; $x - d$ at $1_u$, $4_o$ |
| Hopf link | $2$ | $x$ at $2_u$, $1_o$; $x + d$ at $1_u$, $2_o$ |
| virtual trefoil | $1$ | $x$ at all four edges |
| virtual Hopf link | $2$ | $x$ at $1_o$; $x + d$ at $1_u$ |

The following hold.

1. (All colorings) If $D$ is a diagram in the table and $q$ is its integer, then assigning $\lambda_{x,d}$ to a pair $(x, d) \in A \times A$ with $qd = 0$ is a bijection from the set of all such pairs to $\operatorname{QC}_{\operatorname{Di}(A)}(D)$.
2. (Number) If $n$ is a natural number, then $|\operatorname{Fox}_n(D)| = n \cdot \gcd(n, q)$.
3. (When nontrivial colorings exist) $D$ has a nontrivial $n$-coloring exactly when $3 \mid n$ for the right-handed trefoil, exactly when $5 \mid n$ for the figure-eight knot, and exactly when $2 \mid n$ for the Hopf link and the virtual Hopf link. The virtual trefoil has none for any $n$.
4. (Values to compare with) $|\operatorname{Fox}_n(\bigcirc)| = n$ and $|\operatorname{Fox}_n(\bigcirc\bigcirc)| = n^2$.
5. (Diagrams that are not equivalent)
   - (i) The diagram of the right-handed trefoil is not equivalent to $\bigcirc$. Neither is its mirror image.
   - (ii) The diagram of the figure-eight knot is not equivalent to $\bigcirc$.
   - (iii) The diagram of the figure-eight knot is equivalent neither to the diagram of the right-handed trefoil nor to its mirror image.
   - (iv) Neither the diagram of the Hopf link nor that of the virtual Hopf link is equivalent to $\bigcirc\bigcirc$.
   - (v) The diagram of the Hopf link is not equivalent to that of the virtual Hopf link.
6. (What Fox colorings cannot tell apart) The following hold for every natural number $n$. The virtual trefoil and $\bigcirc$ have the same number of $n$-colorings. The Hopf link and the virtual Hopf link have the same number of $n$-colorings. For every diagram $D$, the diagrams $D$ and $D^-$ have the same number of $n$-colorings.
:::

## 직관

세잎매듭을 풀어 보려고 아무리 애써도 풀리지 않는다는 것은 증명이 아니었습니다. 이제 증명할 수 있습니다. 세잎매듭은 세 색으로 규칙에 맞게 칠할 수 있습니다. 끈을 어떻게 움직여도 칠하는 방법의 수는 $9$가지로 변하지 않습니다. 그런데 엇갈림이 없는 원을 세 색으로 칠하는 방법은 한 색으로 칠하는 $3$가지뿐입니다. 그러므로 세잎매듭은 원이 될 수 없습니다. 움직임을 하나하나 따라가지 않고 두 수를 견주기만 했습니다.

8자 매듭에는 세 색이 통하지 않습니다. $3$-색칠은 자명한 것뿐입니다. 색을 다섯으로 늘리면 $25$가지가 됩니다. 어느 $n$을 써야 하는지는 매듭마다 다르고, 표의 $q$가 그것을 말해 줍니다. $q$를 셈하는 과정은 연립방정식을 푸는 것입니다. 색 하나를 $x$로 두고 옆의 색을 $x + d$로 두면 나머지 색이 차례로 정해지고, 마지막에 $qd = 0$이라는 조건 하나가 남습니다.

:::figure{name="tricoloring-examples" alt="방향이 있는 오른손 세잎매듭의 다이어그램. 교차점 1, 2, 3에서 끊어진 세 가닥에 x = 0, x + d = 1, x − d = 2가 적혀 있고 색이 서로 다르다. 아래에 자명하지 않은 3-색칠이라고 적혀 있다."}
$A = \mathbb{Z}_n$에서 $n$, $x$, $d$를 바꾸며 오른손 세잎매듭의 $\lambda_{x,d}$가 언제 $n$-색칠이 되는지 볼 수 있습니다. 값이 같은 가닥은 같은 색입니다. $3d$가 $n$의 배수가 아닌 값도 고를 수 있는데, 이때는 교차점 $2$와 $3$에서 조건이 깨져 색칠이 아닙니다.
:::

## 증명

:::idea
위 통과 앞뒤의 색이 같으므로 아래 통과에서 끊은 토막마다 색이 하나이다. 토막의 색에 관한 등식을 풀면 자유롭게 고르는 $x$와 $qd = 0$인 $d$가 남는다. 동치가 아니라는 결론은 색칠의 수가 불변량이라는 것에서 나온다.
:::

:::hint
$\mathbb{Z}_n$에서 $qd = [0]$인 $d$ 전체는 원소가 $\gcd(q, n)$개인 부분군입니다.
:::

:::proof
**(1)** 퀀들 색칠의 4에 의해 $\operatorname{Di}(A)$-색칠의 조건은, 위 통과로 들어오는 변과 나가는 변의 색이 같고, 아래 통과로 들어오는 변과 나가는 변의 색의 합이 위 가닥의 색의 두 배라는 것이다.

*오른손 세잎매듭.* 코드 O1+ U2+ O3+ U1+ O2+ U3+에서 $1_o$로 들어오는 변은 $3_u$, $3_o$로 들어오는 변은 $2_u$, $2_o$로 들어오는 변은 $1_u$이다. 이 세 쌍의 색을 차례로 $x$, $y$, $z$라 하자. 아래 통과 $1_u$로는 변 $3_o$가, $2_u$로는 변 $1_o$가, $3_u$로는 변 $2_o$가 들어온다. 조건은 다음 셋이다.
$$
\begin{aligned}
1_u &: \ y + z = 2x \\
2_u &: \ x + y = 2z \\
3_u &: \ z + x = 2y
\end{aligned}
$$
$d = y - x$로 두면 첫 식은 $z = x - d$이다. 이것을 둘째 식에 넣으면 $2x + d = 2x - 2d$, 곧 $3d = 0$이다. 셋째 식에 넣으면 $2x - d = 2x + 2d$이고 역시 $3d = 0$이다. 따라서 색칠은 정확히 $3d = 0$인 $\lambda_{x,d}$들이다.

*8자 매듭.* 코드 O1− U2− O3+ U4+ O2− U1− O4+ U3+에서 $1_o$, $3_o$, $2_o$, $4_o$로 들어오는 변은 차례로 $3_u$, $2_u$, $4_u$, $1_u$이다. 이 네 쌍의 색을 차례로 $x$, $y$, $z$, $w$라 하자. 아래 통과 $2_u$, $4_u$, $1_u$, $3_u$로 들어오는 변은 차례로 $1_o$, $3_o$, $2_o$, $4_o$이다. 조건은 다음 넷이다.
$$
\begin{aligned}
2_u &: \ x + y = 2z \\
4_u &: \ y + z = 2w \\
1_u &: \ z + w = 2x \\
3_u &: \ w + x = 2y
\end{aligned}
$$
$d = z - x$로 두면 첫 식은 $y = x + 2d$이고 셋째 식은 $w = x - d$이다. 둘째 식은 $2x + 3d = 2x - 2d$, 넷째 식은 $2x - d = 2x + 4d$가 되어 둘 다 $5d = 0$이다.

*호프 연환.* 코드 (O1+ U2+)(O2+ U1+)에서 변 $2_u$와 $1_o$의 색이 같고 변 $1_u$와 $2_o$의 색이 같다. 이것을 $x$, $y$라 하면 $2_u$의 조건은 $x + x = 2y$이고 $1_u$의 조건은 $y + y = 2x$이다. $d = y - x$로 두면 둘 다 $2d = 0$이다.

*가상 세잎매듭.* 코드 O1+ O2+ U1+ U2+에서 $1_o$로 들어오는 변은 $2_u$, $2_o$로 들어오는 변은 $1_o$이므로 변 $2_u$, $1_o$, $2_o$의 색이 같다. 이것을 $x$라 하고 변 $1_u$의 색을 $y$라 하면 $1_u$의 조건은 $x + y = 2x$, 곧 $y = x$이다. $2_u$의 조건 $y + x = 2x$도 성립한다. 따라서 색칠은 상수 색칠이다. $q = 1$이므로 $qd = 0$인 쌍은 $(x, 0)$이고, 여기에 상수 색칠 $\lambda_{x,0}$이 대응한다.

*가상 호프 연환.* 코드 (O1+)(U1+)에서 변 $1_o$는 $1_o$로, 변 $1_u$는 $1_u$로 돌아온다. 두 색을 $x$, $y$라 하면 조건은 $y + y = 2x$이고, $d = y - x$로 두면 $2d = 0$이다.

다섯 경우 모두 $x$와 $d$는 $\lambda_{x,d}$의 값에서 되찾을 수 있으므로(가상 세잎매듭에서는 $d = 0$) 대응은 단사이고, 방금 본 것에 의해 전사이다.

**(2)** [[fox-coloring|폭스 n-색칠]]과 퀀들 색칠의 4에 의해 $\operatorname{Fox}_n(D) = \operatorname{QC}_{\operatorname{Di}(\mathbb{Z}_n)}(D)$이다. (1)에 의해 그 원소의 개수는 $n$과, $qd = [0]$인 $d \in \mathbb{Z}_n$의 개수의 곱이다. 덧셈군 $\mathbb{Z}_n$은 $[1]$이 생성하는 순환군이므로 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 6에 의해 그런 $d$는 $\gcd(q, n)$개이다.

**(3)** 폭스 n-색칠의 2에 의해 자명하지 않은 $n$-색칠이 있는 것은 $\gcd(n, q) > 1$인 것과 같다. $q$가 소수 $3$, $5$, $2$이면 이것은 $q \mid n$인 것과 같다. $q = 1$이면 $\gcd(n, 1) = 1$이다.

**(4)** 폭스 n-색칠의 3에서 $k = 1$과 $k = 2$인 경우이다.

**(5)** [[colorings-are-invariant|색칠의 수는 불변량이다]]의 3에 의해 $n$-색칠의 수는 불변량이므로 [[invariant-of-diagrams|불변량과 판정 방법]]의 2를 쓴다. $3$-색칠의 수는 오른손 세잎매듭에서 $9$, 8자 매듭에서 $3$, $\bigcirc$에서 $3$이다. $5$-색칠의 수는 8자 매듭에서 $25$, $\bigcirc$에서 $5$이다. 폭스 n-색칠의 6에 의해 오른손 세잎매듭의 거울상의 $3$-색칠도 $9$개이다. 이것으로 (i), (ii), (iii)을 얻는다. $3$-색칠의 수는 호프 연환과 가상 호프 연환에서 $3$, $\bigcirc\bigcirc$에서 $9$이므로 (iv)를 얻는다.

(v) $Q = \{1, 2, 3\}$이라 하고, $\tau$를 $1$과 $2$를 맞바꾸고 $3$을 그대로 두는 $Q$의 치환이라 하자. $r_1$과 $r_2$는 $Q$의 항등함수, $r_3 = \tau$로 두고 $a \triangleleft b = r_b(a)$로 정한다.

이 연산으로 $Q$는 [[quandle|퀀들]]이다. $r_1(1) = 1$, $r_2(2) = 2$, $r_3(3) = 3$이므로 (제자리)가 성립하고, $r_b$가 모두 전단사이므로 (되돌림)이 성립한다. $\tau$는 $3$을 $3$으로, $1$과 $2$를 $1$과 $2$ 가운데 하나로 보내므로, 모든 $b, c \in Q$에서 $r_{r_c(b)} = r_b$이다. 또 $r_b$와 $r_c$는 항등함수이거나 $\tau$이므로 $r_c \circ r_b = r_b \circ r_c$이다. 따라서
$$
\begin{aligned}
&(a \triangleleft b) \triangleleft c = r_c(r_b(a)) \\
&\quad = r_b(r_c(a)) = r_{r_c(b)}(r_c(a)) \\
&\quad = (a \triangleleft c) \triangleleft (b \triangleleft c)
\end{aligned}
$$
이고 (자기 분배)가 성립한다. 정의에 의해 $a \triangleleft b \ne a$인 것은 정확히 $b = 3$이고 $a \ne 3$일 때이다.

호프 연환 (O1+ U2+)(O2+ U1+)의 $Q$-색칠에서 (위 가닥)의 조건은 변 $2_u$와 $1_o$의 색이 같고 변 $1_u$와 $2_o$의 색이 같다는 것이다. 이 두 색을 $a$, $b$라 하자. 두 부호가 모두 $1$이므로 $2_u$와 $1_u$의 (아래 가닥)의 조건은 $a = a \triangleleft b$와 $b = b \triangleleft a$이다. 이것이 깨지는 것은 정확히 $a$와 $b$ 가운데 하나만 $3$일 때이고, 그런 쌍 $(a, b)$는 $4$개이다. 따라서 색칠은 $9 - 4 = 5$개이다.

가상 호프 연환 (O1+)(U1+)에서 변 $1_o$의 색을 $a$, 변 $1_u$의 색을 $b$라 하면 (위 가닥)은 $a = a$이고 (아래 가닥)은 $b = b \triangleleft a$이다. 이것이 깨지는 것은 정확히 $a = 3$이고 $b \ne 3$일 때이고, 그런 쌍은 $2$개이다. 따라서 색칠은 $9 - 2 = 7$개이다.

$5 \ne 7$이고 색칠의 수는 불변량이다의 2에 의해 $Q$-색칠의 수는 불변량이므로, 두 다이어그램은 동치가 아니다.

**(6)** (2)와 (4)에 의해 가상 세잎매듭과 $\bigcirc$의 $n$-색칠은 모두 $n$개이고, 호프 연환과 가상 호프 연환은 둘 다 $n \cdot \gcd(n, 2)$개이다. $D$와 $D^-$에 관한 말은 폭스 n-색칠의 6이다.
:::

## 예시와 반례

:::example[8자 매듭의 5-색칠 하나]
표에서 $A = \mathbb{Z}_5$, $x = [0]$, $d = [1]$로 두면 코드의 차례로 다음 색을 얻습니다.

| 변 | $1_o$ | $2_u$ | $3_o$ | $4_u$ | $2_o$ | $1_u$ | $4_o$ | $3_u$ |
|---|---|---|---|---|---|---|---|---|
| 색 | $[0]$ | $[2]$ | $[2]$ | $[1]$ | $[1]$ | $[4]$ | $[4]$ | $[0]$ |

아래 통과 $4_u$에서는 $[2] + [1] = [3]$이고 위 가닥 $4_o$의 색은 $[4]$이므로 두 배가 $[8] = [3]$입니다. 다섯 색 가운데 $[3]$은 나오지 않습니다. 모든 색을 써야 하는 것은 아닙니다.
:::

:::example[여러 n에서의 개수]
(2)로 셈한 $n$-색칠의 수입니다.

| $n$ | $2$ | $3$ | $4$ | $5$ | $6$ | $10$ | $15$ |
|---|---|---|---|---|---|---|---|
| 오른손 세잎매듭 | $2$ | $9$ | $4$ | $5$ | $18$ | $10$ | $45$ |
| 8자 매듭 | $2$ | $3$ | $4$ | $25$ | $6$ | $50$ | $75$ |
| 호프 연환 | $4$ | $3$ | $8$ | $5$ | $12$ | $20$ | $15$ |
| $\bigcirc$ | $2$ | $3$ | $4$ | $5$ | $6$ | $10$ | $15$ |
| $\bigcirc\bigcirc$ | $4$ | $9$ | $16$ | $25$ | $36$ | $100$ | $225$ |

$n = 4$인 세로줄에서는 두 매듭과 $\bigcirc$가 갈리지 않습니다.
:::

:::counterexample[3-색칠이 자명하다고 매듭이 풀리는 것은 아니다]
8자 매듭의 $3$-색칠은 자명한 $3$개뿐이어서 $\bigcirc$와 같습니다. 그런데 (5)의 (ii)에 의해 8자 매듭은 $\bigcirc$와 동치가 아닙니다. 한 가지 $n$에서 가르지 못했다고 해서 두 다이어그램이 동치라고 말할 수는 없습니다.
:::

:::counterexample[모든 n에서 같아도 동치가 아닐 수 있다]
(6)에 의해 호프 연환과 가상 호프 연환은 모든 $n$에서 $n$-색칠의 수가 같습니다. 그런데 (5)의 (v)에 의해 둘은 동치가 아닙니다. 폭스 색칠은 부호를 보지 않지만 다른 퀀들은 봅니다. 두 연환을 가른 것은 이면체 퀀들이 아닌 퀀들입니다.
:::

## 확인 질문

:::check[연립방정식을 스스로 풀기]
$2$개의 교차점을 갖는 다이어그램 (O1+ U2−)(O2− U1+)의 $n$-색칠은 몇 개인가요?

**답.** 호프 연환의 코드에서 2의 부호만 바꾼 것입니다. 폭스 색칠의 조건에는 부호가 나오지 않으므로 색칠이 호프 연환과 같고, 개수는 $n \cdot \gcd(n, 2)$입니다.
:::

:::check[왼손과 오른손]
(5)의 (i)에서 세잎매듭의 거울상도 $\bigcirc$와 동치가 아니라고 했습니다. 이 항목의 방법으로 오른손 세잎매듭이 그 거울상과 동치가 아니라는 것도 보일 수 있나요?

**답.** 폭스 색칠로는 보일 수 없습니다. (6)에 의해 모든 $n$에서 색칠의 수가 같기 때문입니다. 동치인지 아닌지를 이 항목이 말해 주지 않는다는 뜻이지, 동치라는 뜻은 아닙니다.
:::

:::check[n = 30일 때]
오른손 세잎매듭, 8자 매듭, 호프 연환의 $30$-색칠은 각각 몇 개인가요?

**답.** (2)에 의해 $30 \cdot 3 = 90$개, $30 \cdot 5 = 150$개, $30 \cdot 2 = 60$개입니다.
:::
