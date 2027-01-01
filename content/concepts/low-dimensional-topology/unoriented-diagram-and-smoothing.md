---
title: 방향을 잊은 다이어그램과 풀기
title_en: Unoriented Diagrams and Smoothings
aliases: [방향 없는 다이어그램, 교차점 풀기, A-풀기, B-풀기, 방향대로 풀기, 상태의 원, 카우프만 상태, unoriented link diagram, smoothing of a crossing, oriented smoothing, Kauffman state]
kind: definition
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 교차점마다 끈의 끝이 네 개 있다고 보고 끝끼리의 연결만 적으면 방향을 잊은 다이어그램이 된다. 교차점에서 네 끝을 두 개씩 새로 이어 교차점을 없애는 것을 풀기라 하고, 모든 교차점을 풀었을 때 생기는 원의 개수를 그림 없이 센다. 한 교차점의 풀기만 바꾸면 원의 개수는 많아야 하나 달라진다.
requires: [set, subset, set-operations, function, function-composition, inverse-function, injective-surjective-bijective, image-and-preimage, cartesian-product, mathematical-induction, equivalence-relation, equivalence-class, finite-set, number-of-elements-is-unique, symmetric-group, cycle-permutation, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, deleting-passes, mirror-reverse-crossing-change]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Definition V.3.1, p. 41; Proposition V.3.2 의 증명 (i), p. 42; p. 46"
    checked: original
    note: "출처는 교차점의 두 풀기를 그림으로 그리고, 상태를 교차점마다 +1 이나 −1 을 정하는 함수로, |sD| 를 상태대로 교차점을 바꾼 다이어그램의 성분의 수로 정한다. 이 항목의 1, −1 은 출처의 +1, −1 이다. A 가 붙는 풀기가 이 항목의 A-풀기와 같다는 것은 41쪽의 그림에서 위 가닥을 시계 반대 방향으로 돌려 확인했다. 출처는 46쪽에서 상태가 한 교차점에서만 다른 경우의 |sD| 를 견준다."
  - ref: kauffman-knot-diagrammatics
    loc: "7.3절, pp. 72–73; 9절, pp. 85–86; p. 89 (Remark 와 Figure 63)"
    checked: original
    note: "출처는 위 가닥을 시계 반대 방향으로 돌릴 때 쓸고 지나가는 두 영역에 A 를 적고 그 두 영역을 잇는 풀기를 A 로 표시한다. (다이어그램의 네 끝)의 번호 0, 1, 2, 3 과 A-풀기를 이 규칙에 맞추었다. 출처는 평면이 아닌 다이어그램에서도 상태의 원을 센다. 89쪽은 교차점마다 네 변의 이름을 네 글자 [abcd] 로 적는 코드를 소개한다. 위 가닥의 변에서 시작해 시계 방향으로 읽는다. 이 항목은 아래 가닥의 들어오는 끝에서 시작해 시계 반대 방향으로 0, 1, 2, 3 을 붙인다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "3절, Proposition 2 의 증명, pp. 4–5; 7.3절, Lemma 27 과 증명, pp. 21–22"
    checked: original
    note: "출처는 한 교차점의 풀기만 다른 두 상태 사이에서 원의 개수가 1 늘거나 1 줄거나 그대로인 세 경우를 나눈다. (3)의 마지막 말이 그것이다. 출처는 그대로인 경우를 'single cycle bifurcation' 이라 부르고, 연결된 그림에 그런 경우가 없는 것이 면을 두 색으로 칠할 수 있다는 조건(출처의 'locally checkerboard colorable')과 같다는 것을 보인다. 22쪽은 교차점이 하나인 그림을 두 종류로 나누는데, 반례 '풀기를 바꾸어도 원의 개수가 그대로인 다이어그램'은 원의 개수가 그대로인 종류이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$, 통과의 집합 $P_C$와 통과 $c_o$, $c_u$, 변의 집합 $E_D$, 성분의 수, 동형은 [[link-diagram|연환 다이어그램]]의 것이고, 교차점을 지운 $D - S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]], $D^-$, $D^{\mathsf r}$, $D^{\times S}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다. 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다.

**쌍으로 잇기.** $X$가 [[finite-set|유한집합]]이고 $J \subseteq X \times X$라 하자. $x, y \in X$에 대하여 $x_0 = x$, $x_n = y$인 $X$의 원소의 열 $x_0, \dots, x_n$($n \ge 0$)이 있어 $1 \le i \le n$마다 $(x_{i-1}, x_i) \in J$ 또는 $(x_i, x_{i-1}) \in J$이면, $x$와 $y$가 $J$로 **이어져 있다**고 한다. 아래 1의 (i)에 의해 이것은 $X$ 위의 [[equivalence-relation|동치관계]]이다. 그 [[equivalence-class|동치류]]의 개수를 $\operatorname{nc}(X; J)$로 쓴다.

**네 끝의 세 가지 짝.** $\{0, 1, 2, 3\}$의 치환 $\lambda_1$, $\lambda_{-1}$, $\lambda_0$을
$$
\begin{aligned}
\lambda_1 &= (0\ 1)(2\ 3), \\
\lambda_{-1} &= (1\ 2)(3\ 0), \\
\lambda_0 &= (0\ 2)(1\ 3)
\end{aligned}
$$
로 둔다. 유한집합 $C$에 대하여 $K_C = C \times \{0, 1, 2, 3\}$이라 하고, $c \in C$, $v \in \{1, -1, 0\}$에 대하여 $\lambda_v(c, i) = (c, \lambda_v(i))$로 쓴다. $K_{\{c\}}$는 $K_c$로 줄여 쓴다.

**방향을 잊은 다이어그램.** 다음을 만족하는 세 자료 $U = (C, \alpha, k)$를 **방향을 잊은 다이어그램**(unoriented diagram)이라 한다. $C$는 유한집합이고, $\alpha : K_C \to K_C$는 모든 $x \in K_C$에서 $\alpha(\alpha(x)) = x$, $\alpha(x) \ne x$인 함수이며, $k \ge 0$은 정수이고 $C = \emptyset$이면 $k \ge 1$이다. $C$의 원소를 $U$의 **교차점**, $K_C$의 원소를 $U$의 **끝**, $k$를 교차점 없는 원의 개수라 한다. $(c, 0)$, $(c, 2)$는 $c$의 아래 가닥의 두 끝, $(c, 1)$, $(c, 3)$은 위 가닥의 두 끝으로 읽고, 네 끝은 $c$의 둘레를 시계 반대 방향으로 돌 때 $0, 1, 2, 3$의 차례로 나온다고 읽는다. $\alpha(x)$는 끝 $x$에서 교차점 밖으로 끈을 따라가 처음 닿는 끝으로 읽는다.

**상태와 원의 개수.** 함수 $s : C \to \{1, -1, 0\}$을 $U$의 **넓은 상태**라 하고, 값이 모두 $1$ 또는 $-1$인 넓은 상태를 **상태**(state)라 한다. $K_C \times K_C$의 부분집합
$$
\begin{aligned}
&J_{U, s} = \{(x, \alpha(x)) : x \in K_C\} \\
&\ \cup \{(x, \lambda_{s(c)}(x)) : c \in C,\ x \in K_c\}
\end{aligned}
$$
에 대하여
$$
|sU| = \operatorname{nc}(K_C; J_{U, s}) + k
$$
로 두고 $s$의 **원의 개수**라 한다.

**한 교차점 풀기.** $c \in C$, $v \in \{1, -1, 0\}$에 대하여
$$
U_c^{v} = (C - \{c\},\ \alpha',\ k + m)
$$
으로 둔다. $\alpha'$은 $x \in K_{C - \{c\}}$에서 다음과 같이 정한다.

- $\alpha(x) \notin K_c$이면 $\alpha'(x) = \alpha(x)$이다.
- $\alpha(x) \in K_c$이면 $y = \alpha(\lambda_v(\alpha(x)))$로 둔다. $y \notin K_c$이면 $\alpha'(x) = y$이고, $y \in K_c$이면 $\alpha'(x) = \alpha(\lambda_v(y))$이다.

$m$은 $I = \{x \in K_c : \alpha(x) \in K_c\}$로 두고 다음과 같이 정한다.

- $I = K_c$일 때, 모든 $x \in I$에서 $\alpha(x) = \lambda_v(x)$이면 $m = 2$, 아니면 $m = 1$이다.
- $I$의 원소가 $2$개일 때, 모든 $x \in I$에서 $\alpha(x) = \lambda_v(x)$이면 $m = 1$, 아니면 $m = 0$이다.
- $I = \emptyset$일 때 $m = 0$이다.

$U_c^{1}$을 $c$를 **A-풀기** 한 것, $U_c^{-1}$을 $c$를 **B-풀기** 한 것이라 하고, $U_c^{0}$을 $c$를 **그대로 지나가게** 한 것이라 한다. A-풀기와 B-풀기를 $c$의 **풀기**(smoothing)라 한다.

**방향 잊기.** 다이어그램 $D = (C, \varepsilon, \nu, k)$의 통과 $q$마다 $q$로 들어오는 끝 $\operatorname{in}(q)$와 $q$에서 나가는 끝 $\operatorname{out}(q)$를 다음 표로 정한다.

| 끝 | $\varepsilon_c = 1$ | $\varepsilon_c = -1$ |
|---|---|---|
| $\operatorname{in}(c_u)$ | $(c, 0)$ | $(c, 0)$ |
| $\operatorname{out}(c_u)$ | $(c, 2)$ | $(c, 2)$ |
| $\operatorname{in}(c_o)$ | $(c, 3)$ | $(c, 1)$ |
| $\operatorname{out}(c_o)$ | $(c, 1)$ | $(c, 3)$ |

모든 $p \in P_C$에서 $\operatorname{out}(p)$와 $\operatorname{in}(\nu(p))$를 맞바꾸는 함수를 $\alpha_D$라 하고 $D^{\flat} = (C, \alpha_D, k)$로 둔다. $D^{\flat}$을 $D$의 방향을 잊은 다이어그램이라 한다. $D$의 (넓은) 상태는 $D^{\flat}$의 것이고 $|sD| = |sD^{\flat}|$로 쓴다.

**방향대로 풀기.** $c \in C$이면
$$
D^{\parallel c} = (C, \varepsilon, \nu (c_o\ c_u), k) - \{c\}
$$
로 두고, $D$에서 $c$를 **방향대로 푼** 다이어그램(oriented smoothing)이라 한다. $\nu (c_o\ c_u)$는 $c_o$를 $\nu(c_u)$로, $c_u$를 $\nu(c_o)$로 보내고 나머지 통과에서는 $\nu$와 같은 치환이다.

다음이 성립한다. $U = (C, \alpha, k)$는 방향을 잊은 다이어그램이고 $D = (C, \varepsilon, \nu, k)$는 다이어그램이다.

1. (이어진 것끼리의 류) $X$가 유한집합이고 $J \subseteq X \times X$라 하자.
   - (i) $J$로 이어져 있다는 관계는 $X$ 위의 동치관계이다. $\approx$가 $X$ 위의 동치관계이고 모든 $(a, b) \in J$에서 $a \approx b$이면, $J$로 이어진 모든 $x$, $y$에서 $x \approx y$이다.
   - (ii) $f : X \to Y$가 전사이고, $f(x) = f(x')$인 $x$, $x'$은 언제나 $J$로 이어져 있다고 하자. $J' = \{(f(a), f(b)) : (a, b) \in J\}$이면 $x$, $y$가 $J$로 이어져 있는 것은 정확히 $f(x)$, $f(y)$가 $J'$으로 이어져 있을 때이고, $\operatorname{nc}(X; J) = \operatorname{nc}(Y; J')$이다.
   - (iii) $a, b \in X$라 하자. $\operatorname{nc}(X; J \cup \{(a, b)\})$는 $a$와 $b$가 $J$로 이어져 있으면 $\operatorname{nc}(X; J)$이고, 아니면 $\operatorname{nc}(X; J) - 1$이다.
   - (iv) $a \in X$라 하자. $b \ne a$인 $(a, b)$ 또는 $(b, a)$가 $J$에 있으면, $J$의 쌍에 나오는 $a$를 모두 $b$로 바꾼 집합 $J'$에 대하여 $\operatorname{nc}(X; J) = \operatorname{nc}(X - \{a\}; J')$이다. $J$의 쌍 가운데 $a$가 나오는 것이 $(a, a)$뿐이거나 없으면 $\operatorname{nc}(X; J) = \operatorname{nc}(X - \{a\}; J - \{(a, a)\}) + 1$이다.
2. (하나씩 풀어서 세기) $c \in C$, $v \in \{1, -1, 0\}$이면 $U_c^{v}$는 방향을 잊은 다이어그램이다. $s$가 $s(c) = v$인 $U$의 넓은 상태이고 $s'$이 $s$를 $C - \{c\}$로 제한한 것이면 $|sU| = |s'U_c^{v}|$이다. $|sU| \ge 1$이고, $C = \emptyset$이면 $|sU| = k$이다.
3. (한 교차점에서만 바꾸기) $c \in C$이고, $s_1$, $s_{-1}$, $s_0$이 $c$에서의 값이 차례로 $1$, $-1$, $0$이고 나머지 교차점에서는 서로 같은 세 넓은 상태라 하자. 세 수 $|s_1U|$, $|s_{-1}U|$, $|s_0U|$ 가운데 하나는 나머지 둘보다 정확히 $1$ 크고, 나머지 둘은 서로 같다. 특히 $|s_1U|$와 $|s_{-1}U|$의 차는 $0$, $1$, $-1$ 가운데 하나이다.
4. (다이어그램의 변으로 세기) $s$가 $D$의 넓은 상태이면 $|sD| = \operatorname{nc}(E_D; L)$이다. 여기서 $L$은 $c \in C$마다 다음 두 쌍을 모은 집합이고, $\operatorname{e}(q) = \nu^{-1}(q)$는 통과 $q$로 들어오는 변이다. $q$에서 나가는 변은 $q$이다.
   - $s(c) = \varepsilon_c$이면 $(\operatorname{e}(c_o), c_u)$, $(\operatorname{e}(c_u), c_o)$
   - $s(c) = -\varepsilon_c$이면 $(\operatorname{e}(c_o), \operatorname{e}(c_u))$, $(c_o, c_u)$
   - $s(c) = 0$이면 $(\operatorname{e}(c_o), c_o)$, $(\operatorname{e}(c_u), c_u)$

   모든 값이 $0$인 넓은 상태의 원의 개수는 $D$의 성분의 수이다.
5. (지우기와 방향대로 풀기) $c \in C$라 하자.
   - (i) $(D - \{c\})^{\flat} = (D^{\flat})_c^{0}$이고 $(D^{\parallel c})^{\flat} = (D^{\flat})_c^{\varepsilon_c}$이다. 곧 $\varepsilon_c = 1$이면 A-풀기가, $\varepsilon_c = -1$이면 B-풀기가 방향대로 푼 것이다.
   - (ii) $D^{\parallel c}$의 성분의 수는, $c_o$와 $c_u$가 $\nu$의 같은 궤도에 있으면 $D$의 성분의 수보다 $1$ 크고, 다른 궤도에 있으면 $1$ 작다.
   - (iii) $S \subseteq C$이고 $s$가 $D - S$의 넓은 상태이면, $S$에서 값을 $0$으로 정해 $C$로 넓힌 넓은 상태 $\bar s$에 대하여 $|s(D - S)| = |\bar s D|$이다.
6. (이름과 세 가지 조작) $s$가 $D$의 넓은 상태라 하자.
   - (i) $h$가 $D$에서 $D'$으로의 동형이면 $|(s \circ h^{-1})D'| = |sD|$이다.
   - (ii) $|sD^{\mathsf r}| = |sD|$이고 $|sD| = |(-s)D^-|$이다.
   - (iii) $S \subseteq C$이면, $S$에서 값의 부호를 바꾸고 $C - S$에서는 $s$와 같은 넓은 상태 $s^S$에 대하여 $|sD| = |s^S D^{\times S}|$이다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
A diagram $D = (C, \varepsilon, \nu, k)$, its passes $P_C$, its edges $E_D$, its components, the diagram $D - S$ and the diagrams $D^-$, $D^{\mathsf r}$, $D^{\times S}$ are as in the earlier entries.

**Joining by pairs.** Let $X$ be a finite set and $J \subseteq X \times X$. Two elements $x, y$ are *joined* by $J$ if there is a sequence $x = x_0, \dots, x_n = y$ $(n \ge 0)$ such that $(x_{i-1}, x_i) \in J$ or $(x_i, x_{i-1}) \in J$ for each $i$. This is an equivalence relation, and $\operatorname{nc}(X; J)$ is the number of its classes.

**Three pairings.** Put $\lambda_1 = (0\ 1)(2\ 3)$, $\lambda_{-1} = (1\ 2)(3\ 0)$, $\lambda_0 = (0\ 2)(1\ 3)$, $K_C = C \times \{0,1,2,3\}$, $K_c = K_{\{c\}}$ and $\lambda_v(c, i) = (c, \lambda_v(i))$.

**Unoriented diagrams.** An *unoriented diagram* is a triple $U = (C, \alpha, k)$ where $C$ is a finite set, $\alpha : K_C \to K_C$ satisfies $\alpha(\alpha(x)) = x \ne \alpha(x)$ for all $x$, and $k \ge 0$ is an integer with $k \ge 1$ if $C = \emptyset$. The elements of $K_C$ are the *ends*. We read $(c,0), (c,2)$ as the ends of the under-strand and $(c,1), (c,3)$ as those of the over-strand, in counterclockwise order $0,1,2,3$.

**States.** A *wide state* is a function $s : C \to \{1,-1,0\}$; it is a *state* if it never takes the value $0$. Let $J_{U,s}$ consist of the pairs $(x, \alpha(x))$ for $x \in K_C$ and $(x, \lambda_{s(c)}(x))$ for $c \in C$, $x \in K_c$. The *number of circles* of $s$ is $|sU| = \operatorname{nc}(K_C; J_{U,s}) + k$.

**Resolving one crossing.** For $c \in C$ and $v \in \{1,-1,0\}$ put $U_c^v = (C - \{c\}, \alpha', k + m)$. Here $\alpha'(x) = \alpha(x)$ if $\alpha(x) \notin K_c$; otherwise, with $y = \alpha(\lambda_v(\alpha(x)))$, we put $\alpha'(x) = y$ if $y \notin K_c$ and $\alpha'(x) = \alpha(\lambda_v(y))$ if $y \in K_c$. Let $I = \{x \in K_c : \alpha(x) \in K_c\}$. If $I = K_c$, then $m = 2$ when $\alpha = \lambda_v$ on $I$ and $m = 1$ otherwise; if $|I| = 2$, then $m = 1$ when $\alpha = \lambda_v$ on $I$ and $m = 0$ otherwise; if $I = \emptyset$, then $m = 0$. We call $U_c^1$ the *A-smoothing* and $U_c^{-1}$ the *B-smoothing* at $c$; $U_c^0$ lets the two strands pass through.

**Forgetting the orientation.** The ends $\operatorname{in}(q)$ and $\operatorname{out}(q)$ of a pass $q$ of $D$ are given by the table. Let $\alpha_D$ exchange $\operatorname{out}(p)$ and $\operatorname{in}(\nu(p))$ for all $p \in P_C$, and put $D^\flat = (C, \alpha_D, k)$ and $|sD| = |sD^\flat|$.

**Oriented smoothing.** Put $D^{\parallel c} = (C, \varepsilon, \nu(c_o\ c_u), k) - \{c\}$.

1. (Classes) Let $X$ be finite and $J \subseteq X \times X$.
   - (i) Being joined by $J$ is an equivalence relation, contained in every equivalence relation that contains $J$.
   - (ii) Let $f : X \to Y$ be onto, and suppose that $f(x) = f(x')$ implies that $x, x'$ are joined by $J$. With $J' = \{(f(a), f(b)) : (a,b) \in J\}$, elements $x, y$ are joined by $J$ exactly when $f(x), f(y)$ are joined by $J'$, and $\operatorname{nc}(X; J) = \operatorname{nc}(Y; J')$.
   - (iii) Adding a pair $(a,b)$ to $J$ leaves the number of classes unchanged if $a, b$ are already joined, and lowers it by $1$ otherwise.
   - (iv) If $(a,b)$ or $(b,a)$ is in $J$ with $b \ne a$, then replacing $a$ by $b$ in all pairs and removing $a$ from $X$ does not change the number of classes. If $a$ occurs in no pair other than possibly $(a,a)$, then removing $a$ and $(a,a)$ lowers the number by $1$.
2. (One crossing at a time) $U_c^v$ is an unoriented diagram. If $s(c) = v$ and $s'$ is the restriction of $s$ to $C - \{c\}$, then $|sU| = |s'U_c^v|$. Always $|sU| \ge 1$, and $|sU| = k$ if $C = \emptyset$.
3. (Changing one crossing) Let $s_1, s_{-1}, s_0$ be wide states with the indicated values at $c$ and equal elsewhere. Among $|s_1U|$, $|s_{-1}U|$, $|s_0U|$ one is exactly $1$ larger than the other two, and the other two are equal. In particular $|s_1U| - |s_{-1}U| \in \{0, 1, -1\}$.
4. (Counting with edges) If $s$ is a wide state of $D$, then $|sD| = \operatorname{nc}(E_D; L)$, where $L$ contains for each $c$ the two pairs listed in the Korean statement according to $s(c) = \varepsilon_c$, $s(c) = -\varepsilon_c$ or $s(c) = 0$. Here $\operatorname{e}(q) = \nu^{-1}(q)$ is the edge entering $q$. For the wide state with all values $0$ the number of circles is the number of components of $D$.
5. (Deleting and oriented smoothing) Let $c \in C$.
   - (i) $(D - \{c\})^\flat = (D^\flat)_c^0$ and $(D^{\parallel c})^\flat = (D^\flat)_c^{\varepsilon_c}$. So the oriented smoothing is the A-smoothing if $\varepsilon_c = 1$ and the B-smoothing if $\varepsilon_c = -1$.
   - (ii) The number of components of $D^{\parallel c}$ is one more than that of $D$ if $c_o, c_u$ lie in the same orbit of $\nu$, and one less otherwise.
   - (iii) If $S \subseteq C$ and $s$ is a wide state of $D - S$, then $|s(D - S)| = |\bar s D|$, where $\bar s$ extends $s$ by $0$ on $S$.
6. (Names and three operations) Let $s$ be a wide state of $D$.
   - (i) If $h$ is an isomorphism from $D$ to $D'$, then $|(s \circ h^{-1})D'| = |sD|$.
   - (ii) $|sD^{\mathsf r}| = |sD|$ and $|sD| = |(-s)D^-|$.
   - (iii) If $S \subseteq C$ and $s^S$ is $s$ with its values negated on $S$, then $|sD| = |s^S D^{\times S}|$.
:::

## 직관

네거리에 고가도로가 하나 있다고 합시다. 위로 지나는 길과 아래로 지나는 길은 만나지 않습니다. 이 네거리를 뜯어고쳐 두 길이 엇갈리지 않게 하되, 네거리로 들어오는 길목 넷은 그대로 쓰기로 합니다. 이웃한 길목끼리 두 개씩 잇는 방법은 두 가지입니다. 그 둘이 A-풀기와 B-풀기입니다. 도시의 네거리를 모두 이렇게 고치면 남는 것은 서로 만나지 않는 순환도로 몇 개이고, 그 개수가 상태의 원의 개수입니다.

두 풀기를 A와 B로 가르는 규칙에는 방향이 필요 없습니다. 위 가닥을 시계 반대 방향으로 조금 돌리면 끝 $1$은 끝 $2$ 쪽으로, 끝 $3$은 끝 $0$ 쪽으로 쓸고 갑니다. 이때 쓸리는 두 구석, 곧 $1$과 $2$ 사이의 구석과 $3$과 $0$ 사이의 구석을 하나로 트는 풀기가 A-풀기입니다. 두 구석을 트려면 끈은 $0$과 $1$, $2$와 $3$을 이어야 합니다. 이것이 $\lambda_1$입니다.

통과에 방향이 있는 다이어그램에서는 두 풀기 가운데 하나만 방향과 맞습니다. 방향과 맞는 풀기는 들어오는 끝을 나가는 끝에 잇고, 다른 풀기는 들어오는 끝끼리, 나가는 끝끼리 잇습니다. 뒤의 풀기를 하면 화살표가 서로 부딪치므로 통과의 치환 $\nu$로는 적을 수 없습니다. 그래서 방향을 버리고 끝끼리의 짝 $\alpha$만 적은 자료를 새로 정했습니다.

$\lambda_0$은 풀기가 아니라 두 가닥을 그냥 지나가게 두는 것입니다. 이것까지 함께 세면 3처럼 세 수 사이의 간단한 관계가 나오고, 교차점을 지운 다이어그램의 원을 원래 다이어그램에서 셀 수 있습니다.

:::figure{name="unoriented-diagram-and-smoothing" alt="위쪽에 네 끝 0, 1, 2, 3을 잇는 세 방법인 B-풀기, 그대로, A-풀기가 있다. 아래에는 오른손 세잎매듭의 세 교차점을 모두 A-풀기 해서 생긴 원 두 개가 있다."}
오른손 세잎매듭 $D$의 교차점마다 $s$의 값을 골라 봅시다. $1$은 A-풀기, $-1$은 B-풀기, $0$은 그대로 지나가게 하는 것입니다. 서로 다른 원은 색이 다르고, 아래에 원의 개수 $|sD|$가 나옵니다. 한 교차점의 값만 바꾸면 3이 말하는 대로 세 수 가운데 하나만 $1$ 큽니다.
:::

## 증명

:::idea
원의 개수는 이어진 것끼리 묶은 류의 개수이다. 다른 쌍과 이어진 원소 하나를 지우고 이름을 바꾸어도 류의 개수가 변하지 않는다는 것(1의 (iv))을 교차점의 네 끝에 되풀이해서 쓰면 교차점 하나를 푼 다이어그램이 나온다. 그러면 세 가지 이음을 견주는 문제는 교차점이 하나뿐인 경우로 줄어든다.
:::

:::hint
2의 증명에서는 $K_c$의 네 끝 가운데 $\alpha$로 서로 이어진 것이 몇 개인지에 따라 $I$의 원소가 $0$개, $2$개, $4$개인 경우를 나누어 보세요.
:::

:::hint
5의 둘째 등식은 첫째 등식에서 나옵니다. $\nu (c_o\ c_u)$로 만든 다이어그램과 $D$를 견주면 $c$의 나가는 끝 두 개만 서로 바뀌어 있습니다.
:::

:::proof
**(1)** (i) $n = 0$인 열이 $x$와 $x$를 잇고, 열을 거꾸로 적으면 $y$와 $x$를 이으며, 두 열을 이어 붙이면 추이성을 얻는다. $\approx$가 $J$의 모든 쌍을 관계에 넣으면 열의 이웃한 두 원소는 대칭성에 의해 $\approx$ 관계이고, $n$에 대한 [[mathematical-induction|귀납법]]과 추이성에 의해 $x_0 \approx x_n$이다.

(ii) $x$, $y$를 $J$로 잇는 열을 $f$로 옮기면 $f(x)$, $f(y)$를 $J'$으로 잇는 열이 된다. 거꾸로 $f(x) = y_0, y_1, \dots, y_n = f(y)$가 $J'$으로 잇는 열이라 하자. $1 \le i \le n$마다 $\{y_{i-1}, y_i\} = \{f(a), f(b)\}$인 $(a, b) \in J$가 있으므로, $f(u_i) = y_{i-1}$, $f(u'_i) = y_i$이고 $J$로 이어진 $u_i, u'_i \in X$가 있다. $x$와 $u_1$, $u'_i$와 $u_{i+1}$, $u'_n$과 $y$는 $f$의 값이 같으므로 가정에 의해 $J$로 이어져 있다. (i)의 추이성에 의해 $x$와 $y$는 $J$로 이어져 있다($n = 0$이면 $f(x) = f(y)$이므로 바로 가정에서 나온다). 따라서 $x$의 류에 $f(x)$의 류를 대응시키는 함수는 잘 정의되고 단사이며, $f$가 전사이므로 전사이다.

(iii) $J_1 = J \cup \{(a, b)\}$로 둔다. $a$, $b$가 $J$로 이어져 있으면 (i)의 둘째 문장에 의해 $J_1$로 이어진 두 원소는 $J$로 이어져 있으므로 두 관계가 같다. 이어져 있지 않다고 하자. $a$, $b$의 $J$에 의한 류를 $A$, $B$라 하면 $A \ne B$이다. $A \cup B$와 나머지 $J$의 류들은 $X$를 나누고, "같은 조각에 있다"는 $J_1$의 쌍을 모두 관계에 넣는 동치관계이다. 거꾸로 같은 조각에 있는 두 원소는 $J_1$로 이어져 있다. 따라서 (i)에 의해 $J_1$의 류는 정확히 이 조각들이고 그 개수는 하나 적다.

(iv) 첫째 경우에는 $a$를 $b$로 보내고 나머지를 그대로 두는 전사 $f : X \to X - \{a\}$에 (ii)를 쓴다. $f(x) = f(x')$이고 $x \ne x'$이면 $\{x, x'\} = \{a, b\}$이고 이 둘은 이어져 있다. 둘째 경우에는 $a$에서 시작하는 열이 $a$를 떠나지 못하므로 $\{a\}$가 하나의 류이다. $a$가 아닌 두 원소를 잇는 열에는 $a$가 나오지 않으므로 나머지 류는 $X - \{a\}$에서 $J - \{(a, a)\}$로 만든 류와 같다.

앞으로 $(y, y)$ 꼴의 쌍을 $J$에서 빼거나 더해도, 또 $(x, y)$와 $(y, x)$ 가운데 하나가 있을 때 다른 하나를 빼거나 더해도 이어져 있다는 관계가 변하지 않는다는 것을 그대로 쓴다. 정의에서 바로 나온다.

**(2)** $\alpha$는 $I$를 $I$로 보내고 고정점이 없으므로 $I$의 원소는 $0$개, $2$개, $4$개 가운데 하나이다. $J_{U, s}$의 쌍 가운데 $K_c$의 원소가 나오는 것은 $p \in K_c$마다 $\{p, \alpha(p)\}$와 $\{p, \lambda_v(p)\}$를 이루는 쌍뿐이다. $X = K_C$에서 $K_c$의 네 원소를 1의 (iv)로 하나씩 지운다.

*$I = \emptyset$인 경우.* $p \in K_c$마다 $\alpha(p) \notin K_c$이므로 $p$를 $\alpha(p)$로 바꾸며 지운다. 남는 쌍은 $K_c$의 원소가 나오지 않던 쌍과 $(\alpha(p), \alpha(\lambda_v(p)))$들이다. $x = \alpha(p)$이면 $\alpha(p') $ ($p' = \lambda_v(p)$)이 $\alpha'(x)$이다. 따라서 $\alpha'$은 $\alpha(p)$와 $\alpha(\lambda_v(p))$를 맞바꾸고 나머지 끝에서 $\alpha$와 같다.

*$I$의 원소가 $2$개인 경우.* $I = \{p, \bar p\}$, $\bar p = \alpha(p)$, $K_c - I = \{q, \bar q\}$라 하자. $\lambda_v(p) = \bar p$이면 $\lambda_v(q) = \bar q$이다. $p$를 $\bar p$로 바꾸며 지우면 $\bar p$가 나오는 쌍은 $(\bar p, \bar p)$뿐이므로 $\bar p$를 지울 때 류가 하나 준다. $q$, $\bar q$를 $\alpha(q)$, $\alpha(\bar q)$로 바꾸며 지우면 쌍 $(\alpha(q), \alpha(\bar q))$가 남는다. $m = 1$이고 $\alpha'$은 $\alpha(q)$와 $\alpha(\bar q)$를 맞바꾼다. $\lambda_v(p) \ne \bar p$이면 $\lambda_v(p)$는 $q$ 또는 $\bar q$이므로 이름을 바꾸어 $\lambda_v(p) = q$, $\lambda_v(\bar p) = \bar q$라 해도 된다. $p$를 $\bar p$로, $\bar p$를 $\bar q$로 바꾸며 지우면 쌍 $(q, \bar q)$가 남고, 다시 $q$, $\bar q$를 $\alpha(q)$, $\alpha(\bar q)$로 바꾸며 지우면 쌍 $(\alpha(q), \alpha(\bar q))$가 남는다. $m = 0$이다. $x = \alpha(q)$에서 $y = \alpha(\lambda_v(q)) = \alpha(p) = \bar p \in K_c$이므로 $\alpha'(x) = \alpha(\lambda_v(\bar p)) = \alpha(\bar q)$이고, $x = \alpha(\bar q)$에서도 마찬가지로 $\alpha'(x) = \alpha(q)$이다.

*$I = K_c$인 경우.* $K_c$의 원소가 나오는 쌍에는 $K_c$ 밖의 원소가 나오지 않는다. 모든 $p$에서 $\alpha(p) = \lambda_v(p)$이면 $K_c$는 류 둘 $\{p, \lambda_v(p)\}$로 나뉘고 $m = 2$이다. 그렇지 않은 $p$가 있으면 $\alpha(p)$는 $p$, $\lambda_v(p)$와 다르므로 $p$, $\lambda_v(p)$, $\alpha(p)$, $\lambda_v(\alpha(p))$가 $K_c$의 네 원소이고 모두 이어져 있다. 류는 하나이고 $m = 1$이다. $\alpha'$은 $K_{C - \{c\}}$에서 $\alpha$와 같다.

어느 경우에나 $\alpha'$은 $K_{C - \{c\}}$에서 자기 자신으로 가는 함수이고, 두 번 하면 제자리이며 고정점이 없다. 또 네 원소를 지우고 남은 쌍은 $J_{U_c^v, s'}$과 같은 이어짐을 주고 류는 $m$개 줄었다. $C - \{c\} = \emptyset$이면 $I = K_c$이므로 $m \ge 1$이고, 따라서 $U_c^v$는 방향을 잊은 다이어그램이다. 그리고
$$
\begin{aligned}
|sU| &= \operatorname{nc}(K_C; J_{U, s}) + k \\
&= \operatorname{nc}(K_{C - \{c\}}; J_{U_c^v, s'}) + m + k \\
&= |s'U_c^v|
\end{aligned}
$$
이다. $C = \emptyset$이면 $K_C = \emptyset$이므로 $|sU| = k \ge 1$이고, $C \ne \emptyset$이면 $K_C \ne \emptyset$이므로 류가 하나 이상 있어 $|sU| \ge 1$이다.

**(3)** 교차점의 개수에 대한 귀납법을 쓴다. $C = \{c\}$이면 $K_C = K_c$이고 $I = K_c$이다. $c$의 끝 $(c, 0)$은 $\alpha$에 의해 $(c, 1)$, $(c, 3)$, $(c, 2)$ 가운데 하나로 가고, 그러면 나머지 두 끝끼리 바뀌므로 $\alpha$는 차례로 $\lambda_1$, $\lambda_{-1}$, $\lambda_0$과 같다. $\alpha = \lambda_w$라 하면 $m$의 정의와 2에 의해 $|s_wU| = k + 2$이고 $v \ne w$이면 $|s_vU| = k + 1$이다. $C$에 $c$와 다른 $d$가 있으면, 세 상태의 $d$에서의 값은 같다. 그 값을 $w$라 하면 2에 의해 $|s_vU| = |s'_vU_d^{w}|$이고($s'_v$은 $s_v$를 $C - \{d\}$로 제한한 것), 귀납 가정에 의해 세 수는 진술한 관계에 있다.

**(4)** 표에서 $D$의 교차점 $c$의 네 끝은 $\operatorname{in}(c_u)$, $\operatorname{out}(c_u)$, $\operatorname{in}(c_o)$, $\operatorname{out}(c_o)$로 꼭 한 번씩 나온다. $\nu$가 전단사이므로 $\alpha_D$는 두 번 하면 제자리이고 고정점이 없는 함수이다. 함수 $g : K_C \to P_C$를 $g(\operatorname{out}(p)) = p$, $g(\operatorname{in}(q)) = \nu^{-1}(q)$로 정한다. $g$는 전사이고, $g(x) = g(x')$이면 $x' = x$이거나 $x' = \alpha_D(x)$이다. 1의 (ii)에 의해 류의 개수는 $P_C$에서 쌍 $(g(x), g(\lambda_{s(c)}(x)))$들로 센 것과 같다($\alpha_D$에서 온 쌍은 $(p, p)$ 꼴이다). 표를 보면 $\lambda_0$은 $\operatorname{in}(c_u)$와 $\operatorname{out}(c_u)$, $\operatorname{in}(c_o)$와 $\operatorname{out}(c_o)$를 잇는다. $\varepsilon_c = 1$이면 $\lambda_1$은 $\operatorname{in}(c_u)$와 $\operatorname{out}(c_o)$, $\operatorname{out}(c_u)$와 $\operatorname{in}(c_o)$를 잇고, $\lambda_{-1}$은 $\operatorname{out}(c_o)$와 $\operatorname{out}(c_u)$, $\operatorname{in}(c_o)$와 $\operatorname{in}(c_u)$를 잇는다. $\varepsilon_c = -1$이면 $\lambda_1$은 $\operatorname{in}(c_u)$와 $\operatorname{in}(c_o)$, $\operatorname{out}(c_u)$와 $\operatorname{out}(c_o)$를 잇고, $\lambda_{-1}$은 $\operatorname{in}(c_o)$와 $\operatorname{out}(c_u)$, $\operatorname{out}(c_o)$와 $\operatorname{in}(c_u)$를 잇는다. 이것을 $g$로 옮기면 $L$의 쌍이다. $E_D$는 $P_C$에 $L$의 쌍에 나오지 않는 원소 $(1, w), \dots, (k, w)$를 더한 것이므로 1의 (iv)의 둘째 경우에 의해 $\operatorname{nc}(E_D; L) = \operatorname{nc}(P_C; L) + k = |sD|$이다.

값이 모두 $0$이면 $L$의 쌍은 $(\nu^{-1}(q), q)$($q \in P_C$)이다. 같은 $\nu$의 궤도에 있다는 것은 이 쌍을 모두 관계에 넣는 동치관계이고, 같은 궤도에 있는 두 통과는 $\nu$를 거듭 적용하여([[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 1) 이어진다. 1의 (i)에 의해 류는 $\nu$의 궤도이므로 $|sD| = |\operatorname{Orb}(\nu)| + k$이다.

**(5)** (i) $D - \{c\} = (C - \{c\}, \varepsilon|, \nu_{\downarrow}, k + m_c)$이다. 여기서 $\nu_{\downarrow}$는 $P_c = \{c_o, c_u\}$를 건너뛰고 처음 돌아오는 치환이고 $m_c$는 $P_c$에 들어 있는 궤도의 개수이다. 남은 통과의 $\operatorname{in}$, $\operatorname{out}$은 $D$에서와 같다. $(D^{\flat})_c^0$의 $\alpha'$이 $p \notin P_c$에 대하여 $\operatorname{out}(p)$를 $\operatorname{in}(\nu_{\downarrow}(p))$로 보냄을 보이면 된다. 두 함수 모두 두 번 하면 제자리이므로 이것으로 충분하다. $\nu(p) \notin P_c$이면 두 값은 $\operatorname{in}(\nu(p))$이다. $q = \nu(p) \in P_c$이면 $\alpha_D(\operatorname{out}(p)) = \operatorname{in}(q)$, $\lambda_0(\operatorname{in}(q)) = \operatorname{out}(q)$이므로 정의의 $y$는 $\operatorname{in}(\nu(q))$이다. $\nu(q) \notin P_c$이면 $\nu_{\downarrow}(p) = \nu(q)$이고 $\alpha'(\operatorname{out}(p)) = y$이다. $\nu(q) \in P_c$이면 $\nu$가 단사이고 $p \ne q$이므로 $\nu(q) \ne \nu(p) = q$이다. 따라서 $\nu(q)$는 $P_c$의 다른 통과 $\bar q$이고, $\alpha'(\operatorname{out}(p)) = \alpha_D(\operatorname{out}(\bar q)) = \operatorname{in}(\nu(\bar q))$이다. $\nu(\bar q)$는 $\nu(p) = q$와도 $\nu(q) = \bar q$와도 다르므로 $P_c$에 들지 않고 $\nu_{\downarrow}(p)$와 같다.

$m = m_c$를 확인하자. $\alpha_D(\operatorname{out}(q)) = \lambda_0(\operatorname{out}(q))$인 것은 $\nu(q) = q$일 때이다. $c_o$, $c_u$가 둘 다 고정점이면 $m = 2 = m_c$이고, $\nu$가 $c_o$와 $c_u$를 맞바꾸면 $I = K_c$이고 $\alpha_D \ne \lambda_0$이므로 $m = 1 = m_c$이다. $q$만 고정점이면 $\bar q$의 앞뒤 통과는 $P_c$ 밖에 있으므로 $I = \{\operatorname{in}(q), \operatorname{out}(q)\}$이고 $m = 1 = m_c$이다. $P_c$에 들어 있는 궤도가 없으면 $\nu(q) \in P_c$인 $q \in P_c$는 많아야 하나이고 그때 $\nu(q) = \bar q$이다. $I$는 공집합이거나 $\{\operatorname{out}(q), \operatorname{in}(\bar q)\}$이고, 뒤의 경우 $\lambda_0(\operatorname{out}(q)) = \operatorname{in}(q) \ne \operatorname{in}(\bar q)$이므로 $m = 0 = m_c$이다.

둘째 등식을 보이자. $D_1 = (C, \varepsilon, \nu (c_o\ c_u), k)$로 두고, $\beta$를 $\operatorname{out}(c_o)$와 $\operatorname{out}(c_u)$를 맞바꾸고 $K_C$의 나머지 원소를 그대로 두는 치환이라 하자. $\alpha_{D_1}$은 $\operatorname{out}(c_o)$를 $\operatorname{in}(\nu(c_u)) = \alpha_D(\operatorname{out}(c_u))$로, $\operatorname{out}(c_u)$를 $\alpha_D(\operatorname{out}(c_o))$로 보내고 $p \notin P_c$이면 $\operatorname{out}(p)$를 $\alpha_D(\operatorname{out}(p))$로 보내므로 $\alpha_{D_1} = \beta \alpha_D \beta$이다. (4)의 증명에서 본 대로 $\lambda_{\varepsilon_c}$는 $K_c$에서 $\operatorname{in}(c_o)$와 $\operatorname{out}(c_u)$, $\operatorname{in}(c_u)$와 $\operatorname{out}(c_o)$를 이으므로 $K_c$에서 $\lambda_0 = \beta \lambda_{\varepsilon_c} \beta$이다. $\beta$는 $K_c$를 $K_c$로 옮기고 $K_c$ 밖의 끝을 움직이지 않는다. 그러므로 $\alpha'$과 $m$의 정의에서 $(\alpha_{D_1}, \lambda_0)$으로 계산한 것과 $(\alpha_D, \lambda_{\varepsilon_c})$로 계산한 것이 같다. 곧 $(D_1^{\flat})_c^{0} = (D^{\flat})_c^{\varepsilon_c}$이다. 첫째 등식을 $D_1$에 쓰면 왼쪽은 $(D_1 - \{c\})^{\flat} = (D^{\parallel c})^{\flat}$이다.

(ii) 교차점 지우기와 덩어리 낱말의 1에 의해 $D^{\parallel c}$의 성분의 수는 $D_1$의 성분의 수 $|\operatorname{Orb}(\nu(c_o\ c_u))| + k$이다. 호환을 곱하면 궤도의 개수가 하나 바뀐다의 4를 쓴다.

(iii) $S$의 원소의 개수에 대한 귀납법을 쓴다. $S = \emptyset$이면 $D - S = D$이다. $c \in S$이고 $T = S - \{c\}$이면 교차점 지우기와 덩어리 낱말의 2에 의해 $D - S = (D - T) - \{c\}$이다. $s$를 $c$에서 $0$으로 넓힌 $D - T$의 넓은 상태를 $s_*$라 하면 (i)과 2에 의해 $|s(D - S)| = |s_*(D - T)|$이고, 귀납 가정에 의해 이것은 $|\bar s D|$이다.

**(6)** 전단사 $\rho : K_C \to K_{C'}$이 $J_{D^\flat, s}$의 쌍을 정확히 $J_{D'^\flat, s'}$의 쌍으로 옮기고 $k$가 같으면 1의 (ii)에 의해 $|sD| = |s'D'|$이다. 네 경우에 $\rho$를 준다.

(i) $\rho(c, i) = (h(c), i)$로 둔다. $h$가 부호와 다음 통과를 지키므로 $\alpha_D$를 $\alpha_{D'}$으로 옮기고, $\lambda_{s(c)}$는 $h(c)$에서의 $\lambda_{s(c)}$로 옮긴다.

(ii) 뒤집은 다이어그램에서는 $\rho(c, i) = (c, \lambda_0(i))$로 둔다. $\rho$는 통과마다 $\operatorname{in}(q)$와 $\operatorname{out}(q)$를 맞바꾸므로, $\alpha_D$로 짝지어진 $\operatorname{out}(p)$, $\operatorname{in}(\nu(p))$를 $\operatorname{in}(p)$, $\operatorname{out}(\nu(p))$로 옮긴다. $p = \nu^{-1}(\nu(p))$이므로 이 둘은 $\alpha_{D^{\mathsf r}}$로 짝지어진 끝이다. $\lambda_0$은 $\lambda_1$과도 $\lambda_{-1}$과도 바꾸어 곱할 수 있으므로 $\rho$는 $\lambda_v$로 짝지어진 끝을 $\lambda_v$로 짝지어진 끝으로 옮긴다.

거울상에서는 $\rho$가 $(c, 1)$과 $(c, 3)$을 맞바꾸고 $(c, 0)$, $(c, 2)$를 그대로 둔다고 하자. 표의 두 열을 견주면 $\rho$는 $D$의 $\operatorname{in}(q)$, $\operatorname{out}(q)$를 $D^-$의 $\operatorname{in}(q)$, $\operatorname{out}(q)$로 옮긴다. $\nu$가 같으므로 $\alpha_D$는 $\alpha_{D^-}$로 옮겨진다. $\rho$는 $\lambda_1$의 짝 $\{0, 1\}, \{2, 3\}$을 $\{0, 3\}, \{2, 1\}$로 옮기므로 $\lambda_1$과 $\lambda_{-1}$을 서로 바꾸고, $\lambda_0$은 그대로 둔다.

(iii) $c \notin S$이면 $\rho(c, i) = (c, i)$로, $c \in S$이면 $\varepsilon_c = 1$일 때 $\rho(c, i) = (c, i + 1)$, $\varepsilon_c = -1$일 때 $\rho(c, i) = (c, i - 1)$로 둔다. 둘째 자리에서는 $3$ 다음을 $0$, $0$ 앞을 $3$으로 읽는다. 거울상, 뒤집기, 교차점 바꾸기의 $\tau_S$에 대하여, $D$의 $\operatorname{in}(q)$를 $\rho$로 옮기면 $D^{\times S}$의 $\operatorname{in}(\tau_S(q))$이고 $\operatorname{out}$도 같다. $c \in S$, $\varepsilon_c = 1$이면 $D$의 $\operatorname{in}(c_u) = (c, 0)$, $\operatorname{out}(c_o) = (c, 1)$, $\operatorname{out}(c_u) = (c, 2)$, $\operatorname{in}(c_o) = (c, 3)$이 $(c, 1)$, $(c, 2)$, $(c, 3)$, $(c, 0)$으로 가는데, $c$의 부호가 $-1$인 $D^{\times S}$에서 이것은 차례로 $\operatorname{in}(c_o)$, $\operatorname{out}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{in}(c_u)$이다. $\varepsilon_c = -1$이면 $\operatorname{in}(c_u)$, $\operatorname{in}(c_o)$, $\operatorname{out}(c_u)$, $\operatorname{out}(c_o)$가 $(c, 3)$, $(c, 0)$, $(c, 1)$, $(c, 2)$로 가고, 부호가 $1$인 $D^{\times S}$에서 이것은 차례로 $\operatorname{in}(c_o)$, $\operatorname{in}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{out}(c_u)$이다. $D^{\times S}$의 다음 통과는 $\tau_S \nu \tau_S$이고 $\tau_S(p)$를 $\tau_S(\nu(p))$로 보내므로 $\alpha_D$는 $\alpha_{D^{\times S}}$로 옮겨진다. 한 칸 돌리기는 $\lambda_1$과 $\lambda_{-1}$을 서로 바꾸고 $\lambda_0$을 그대로 둔다.
:::

## 예시와 반례

:::example[교차점 하나인 코드 O1+ U1+]
$\nu$는 $1_o$와 $1_u$를 맞바꿉니다. $\operatorname{out}(1_o) = (1, 1)$은 $\operatorname{in}(1_u) = (1, 0)$과, $\operatorname{out}(1_u) = (1, 2)$는 $\operatorname{in}(1_o) = (1, 3)$과 짝이므로 $\alpha = \lambda_1$입니다. 그래서 A-풀기에서는 원이 $2$개, B-풀기에서는 $1$개이고, 그대로 지나가게 하면 $1$개입니다. 마지막 수가 성분의 수입니다.
:::

:::example[오른손 세잎매듭의 여덟 상태]
[[link-diagram-examples|오른손 세잎매듭]] O1+ U2+ O3+ U1+ O2+ U3+에서 $\alpha$가 맞바꾸는 끝은 다음 여섯 쌍입니다. 끝 $(c, i)$를 $c.i$로 적었습니다.

$$
\begin{gathered}
1.1 \leftrightarrow 2.0, \quad 2.2 \leftrightarrow 3.3, \\
3.1 \leftrightarrow 1.0, \quad 1.2 \leftrightarrow 2.3, \\
2.1 \leftrightarrow 3.0, \quad 3.2 \leftrightarrow 1.3
\end{gathered}
$$

모두 A-풀기 하면 $1.1, 2.0, 2.1, 3.0, 3.1, 1.0$이 한 원을, $2.2, 3.3, 3.2, 1.3, 1.2, 2.3$이 다른 원을 이루어 원은 $2$개입니다. 모두 B-풀기 하면 $\{1.1, 2.0, 2.3, 1.2\}$, $\{2.2, 3.3, 3.0, 2.1\}$, $\{3.1, 1.0, 1.3, 3.2\}$의 $3$개입니다. B-풀기를 한 교차점의 개수가 $0, 1, 2, 3$이면 원은 차례로 $2, 1, 2, 3$개입니다.
:::

:::counterexample[풀기를 바꾸어도 원의 개수가 그대로인 다이어그램]
가상 호프 연환 (O1+)(U1+)에서는 $\nu$가 두 통과를 모두 제자리에 두므로 $\alpha = \lambda_0$입니다. 그대로 지나가게 하면 원이 $2$개이고, A-풀기와 B-풀기에서는 둘 다 $1$개입니다. 그러므로 "한 교차점의 풀기를 바꾸면 원의 개수는 반드시 달라진다"는 이 정의의 다이어그램에서는 거짓입니다.
:::

:::counterexample[방향과 맞지 않는 풀기를 다음 통과로 적으려는 시도]
O1+ U1+에서 B-풀기는 $1_o$로 들어오는 끝 $(1, 3)$과 $1_u$로 들어오는 끝 $(1, 0)$을 잇습니다. 두 끝에서 모두 화살표가 교차점 쪽을 향하므로, 이은 자리에서 "다음에 어디로 가는가"를 $\nu$에서 물려받을 수 없습니다. 5의 (i)이 풀기 하나만을 $D^{\parallel c}$와 맞춘 까닭입니다.
:::

## 확인 질문

:::check[호프 연환의 두 상태]
호프 연환 (O1+ U2+)(O2+ U1+)에서 모두 A-풀기 한 상태의 원의 개수를 4의 방법으로 세어 보세요. $1$만 B-풀기로 바꾸면 몇 개가 되나요?

**답.** 두 부호가 모두 $1$이므로 A-풀기는 방향대로 푸는 것입니다. 들어오는 변은 $\operatorname{e}(1_o) = 2_u$, $\operatorname{e}(2_u) = 1_o$, $\operatorname{e}(2_o) = 1_u$, $\operatorname{e}(1_u) = 2_o$입니다. $L$의 쌍은 $1$에서 $(2_u, 1_u)$, $(2_o, 1_o)$, $2$에서 $(1_u, 2_u)$, $(1_o, 2_o)$이므로 류는 $\{1_u, 2_u\}$, $\{1_o, 2_o\}$의 $2$개입니다. $1$을 B-풀기로 바꾸면 $1$에서 온 쌍이 $(2_u, 2_o)$, $(1_o, 1_u)$가 되어 네 변이 모두 이어지므로 $1$개입니다.
:::

:::check[방향대로 풀었을 때의 성분]
매듭 다이어그램에서 교차점 하나를 방향대로 풀면 성분은 몇 개가 되나요? 푼 뒤에 교차점이 하나 더 남아 있어 그것도 방향대로 풀면 성분은 늘 $3$개인가요?

**답.** 매듭 다이어그램에서는 두 통과가 같은 궤도에 있으므로 5의 (ii)에 의해 $2$개가 됩니다. 둘째 물음의 답은 "아니다"입니다. 남은 교차점의 두 통과가 서로 다른 성분에 있으면 다시 $1$개가 됩니다. 오른손 세잎매듭에서 $3$을 방향대로 풀면 두 성분이 $1$과 $2$에서 만나는 호프 연환과 동형인 다이어그램이 되고, 여기서 $1$을 풀면 성분은 $1$개입니다.
:::
