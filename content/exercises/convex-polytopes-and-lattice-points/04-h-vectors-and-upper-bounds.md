---
written_by: Claude
status: reviewed
sources:
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 1, Balinski's theorem 을 말한 문단, p.7 — 문제 '한 면의 꼭짓점을 모두 지우기'와 관련된다(그 문단은 꼭짓점을 d개보다 적게 지워도 그래프가 이어져 있다는 정리를 말한다. 이 문제는 한 진면의 꼭짓점을 지운다)"
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 2, Example 2.7 (Products), p.30 — 문제 '곱의 h-벡터'의 1 에서 쓰는 곱의 면"
added: 2026-12-29
---

:::exercise[정육면체를 자르는 두 가지 방법]
실수 $s$에 대하여 $P_s$를 $x_1 + x_2 + x_3 \le s$인 $x \in [0, 1]^3$ 전체의 집합이라 하고, $A = P_{5/2}$, $B = P_{3/2}$라 하자.

1. $A$와 $B$의 꼭짓점을 모두 구하고, 둘 다 패싯이 $7$개인 $3$차원 단순 다포체임을 보여라.
2. $c = (1, 3, 9)$가 $\operatorname{ext} A$를 가름을 확인하고, 꼭짓점마다 $\operatorname{down}_c(v, A)$를 세어 $h(A)$를 구하라. $h(B)$도 구하라.
3. $A$와 $B$는 조합적으로 같은가?
:::

:::solution
**1.** $s = \tfrac{5}{2}$나 $\tfrac{3}{2}$이면 $P_s$는 유계인 다면체이고, $0$에 가깝고 세 좌표가 모두 양수인 점에서 일곱 부등식 $-x_i \le 0$, $x_i \le 1$, $x_1 + x_2 + x_3 \le s$가 모두 엄격하므로 $3$차원 다포체이다.

[[extreme-points-of-a-polyhedron|다면체의 극점]]의 (3)에 의해 꼭짓점은 행이 일차독립인 부등식 셋을 등식으로 풀어 얻는 점 가운데 $P_s$에 드는 것이다. 셋이 모두 $x_i$에 관한 것이면 좌표가 모두 $0$이나 $1$인 점이고, 하나가 $x_1 + x_2 + x_3 = s$이면 두 좌표가 $0$이나 $1$이고 나머지 좌표가 $s$에서 그 둘을 뺀 값인 점이다. $s$가 정수가 아니므로 뒤의 점은 나머지 좌표가 $0$보다 크고 $1$보다 작을 때 $P_s$에 든다.

- $A$의 꼭짓점은 $(1, 1, 1)$이 아닌 $0$, $1$의 점 일곱과 $\bigl(1, 1, \tfrac{1}{2}\bigr)$, $\bigl(1, \tfrac{1}{2}, 1\bigr)$, $\bigl(\tfrac{1}{2}, 1, 1\bigr)$이다. 모두 $10$개이다.
- $B$의 꼭짓점은 $(0, 0, 0)$, $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$과, 좌표가 $1$, $\tfrac{1}{2}$, $0$을 어떤 차례로 늘어놓은 점 여섯이다. 모두 $10$개이다.

어느 꼭짓점에서나 일곱 부등식 가운데 등호인 것은 정확히 셋이다. 앞의 꼴에서는 좌표마다 하나이고 합은 $s$가 아니며, 뒤의 꼴에서는 두 좌표에서 하나씩과 합이다. [[facets-of-a-polytope|패싯]]의 (1)의 (iii)에 의해 패싯은 저마다 일곱 부등식 가운데 하나가 정하므로, 꼭짓점을 품는 패싯은 셋 이하이다. [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 (1)에 의해 셋 이상이므로 정확히 셋이다. 곧 $A$와 $B$는 단순 다포체이고, 어느 꼭짓점에서나 등호인 세 부등식은 모두 패싯을 정한다. 일곱 부등식은 저마다 어떤 꼭짓점에서 등호이므로 모두 패싯을 정한다. 서로 다른 두 부등식이 같은 패싯을 정하면 그 패싯의 꼭짓점을 품는 패싯이 셋보다 적으므로, 패싯은 정확히 $7$개이다.

**2.** 단순 다포체의 두 꼭짓점이 이웃인 것은 정확히 함께 드는 패싯이 둘일 때이다. 이웃이면 그 모서리를 품는 패싯이 [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 정확히 둘이다. 거꾸로 두 패싯에 함께 들면, 그 두 패싯의 교집합은 두 점을 품는 면이고 서로 다른 두 패싯에 포함되므로 차원이 $1$이고 두 점을 잇는 모서리이다. 이것으로 이웃을 찾아 $\langle c, v \rangle = v_1 + 3v_2 + 9v_3$의 값과 함께 적으면 다음과 같다.

| $v$ | 값 | 값이 더 작은 이웃 | $\operatorname{down}_c$ |
|---|---|---|---|
| $(0, 0, 0)$ | $0$ | 없음 | $0$ |
| $(1, 0, 0)$ | $1$ | $(0, 0, 0)$ | $1$ |
| $(0, 1, 0)$ | $3$ | $(0, 0, 0)$ | $1$ |
| $(1, 1, 0)$ | $4$ | $(1, 0, 0)$, $(0, 1, 0)$ | $2$ |
| $\bigl(1, 1, \tfrac{1}{2}\bigr)$ | $\tfrac{17}{2}$ | $(1, 1, 0)$ | $1$ |
| $(0, 0, 1)$ | $9$ | $(0, 0, 0)$ | $1$ |
| $(1, 0, 1)$ | $10$ | $(1, 0, 0)$, $(0, 0, 1)$ | $2$ |
| $\bigl(1, \tfrac{1}{2}, 1\bigr)$ | $\tfrac{23}{2}$ | $\bigl(1, 1, \tfrac{1}{2}\bigr),$ $(1, 0, 1)$ | $2$ |
| $(0, 1, 1)$ | $12$ | $(0, 1, 0)$, $(0, 0, 1)$ | $2$ |
| $\bigl(\tfrac{1}{2}, 1, 1\bigr)$ | $\tfrac{25}{2}$ | $\bigl(1, 1, \tfrac{1}{2}\bigr),$ $\bigl(1, \tfrac{1}{2}, 1\bigr),$ $(0, 1, 1)$ | $3$ |

값이 모두 다르므로 $c$는 $\operatorname{ext} A$를 가른다. $\operatorname{down}_c$가 $0, 1, 2, 3$인 꼭짓점이 $1, 4, 4, 1$개이므로 $h(A) = (1, 4, 4, 1)$이다.

[[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]의 (4)의 (i)에 의해 $h_0(B) = h_3(B) = 1$이고, [[dehn-sommerville-relations|덴–서머빌 관계]]의 (4)에 의해 $h_1(B) = h_2(B) = 7 - 3 = 4$이다. 따라서 $h(B) = (1, 4, 4, 1)$이다. 합 $10$은 꼭짓점의 수와 맞는다.

**3.** 같지 않다. $B$에서 $x_1 + x_2 + x_3 = \tfrac{3}{2}$인 패싯은 꼭짓점이 $6$개이다. $A$에서 $x_1 + x_2 + x_3 = \tfrac{5}{2}$인 패싯은 꼭짓점이 $3$개이다. $A$에서 $x_1 = 0$인 패싯의 꼭짓점은 $x_1 = 0$인 $0$, $1$의 점 넷이고, $x_1 = 1$인 패싯의 꼭짓점은 $(1, 0, 0)$, $(1, 1, 0)$, $(1, 0, 1)$, $\bigl(1, 1, \tfrac{1}{2}\bigr)$, $\bigl(1, \tfrac{1}{2}, 1\bigr)$의 다섯이다. $x_2$와 $x_3$에서도 좌표를 바꾸어 같은 수가 나온다. 곧 $A$에는 꼭짓점이 $6$개인 패싯이 없다.

면 순서격자의 순서동형사상은 면의 차원과 포함 관계를 지키므로([[face-lattice-of-a-polytope|면 순서격자]]의 (4)의 (i)) 패싯을 꼭짓점의 수가 같은 패싯으로 보낸다. 따라서 $A$와 $B$는 조합적으로 다르다. $h$-벡터가 같아도 조합적으로 같다고 할 수 없다.
:::

:::exercise[이웃한 차원의 면의 수]
$P$는 $d$차원 다포체이고 $d \ge 1$이라 하자. $f_k$는 $P$의 $k$차원 면의 수이고 $f_{-1} = 1$이다.

1. $P$가 단순 다포체이면 $2f_1 = d f_0$임을 보여라.
2. $P$가 단체 다포체이면 $2f_{d-2} = d f_{d-1}$임을 보여라. $d$가 홀수이면 단체 다포체의 패싯은 짝수 개임을 끌어내라.
3. $P$가 $4$차원 단체 다포체이면 $f_2$와 $f_3$은 $f_0$과 $f_1$로 정해짐을 보이고 그 식을 구하라.
:::

:::solution
**1.** 꼭짓점 $v$와 $v$를 품는 모서리 $E$의 짝 $(v, E)$를 두 가지로 센다. [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 (1)에 의해 꼭짓점마다 그것을 품는 모서리가 $d$개이므로 짝은 $d f_0$개이다. [[polytope|다포체]]의 (2)에 의해 모서리마다 꼭짓점이 둘 들므로 짝은 $2f_1$개이다.

**2.** $d = 1$이면 $f_{-1} = 1$이고 $f_0 = 2$이므로 양쪽이 $2$이다. $d \ge 2$이면 $d - 2$차원 면 $F$와 $F$를 품는 패싯 $G$의 짝 $(F, G)$를 센다. [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 $F$마다 $G$가 정확히 둘이므로 짝은 $2f_{d-2}$개이다. $G$는 $d - 1$차원 기하적 단체이고, $G$에 포함되는 $P$의 면은 정확히 $G$의 면이므로([[faces-by-active-inequalities|등호로 정하는 면]]의 (4)), [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (1)에 의해 $G$마다 $F$가 $C(d, d - 1) = d$개이다. 따라서 짝은 $d f_{d-1}$개이다.

$d$가 홀수이면 $d f_{d-1}$이 짝수이므로 $f_{d-1}$이 짝수이다.

**3.** 2에 의해 $2f_2 = 4f_3$, 곧 $f_2 = 2f_3$이다. [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 (3)에 의해 $f_0 - f_1 + f_2 - f_3 = 0$이므로
$$
\begin{aligned}
f_3 &= f_1 - f_0, \\
f_2 &= 2(f_1 - f_0)
\end{aligned}
$$
이다. 확인으로 $4$차원 교차다포체에서는 $f_0 = 8$, $f_1 = 24$, $f_2 = 32$, $f_3 = 16$이다.
:::

:::exercise[한 면의 꼭짓점을 모두 지우기]
$P$는 차원이 $1$ 이상인 다포체이고 $X \subseteq \operatorname{ext} P$라 하자. $v, w \in X$에 대하여 $X$의 점의 열 $v = u_0, u_1, \dots, u_k = w$($k \ge 0$)가 있어 $u_{i-1}$과 $u_i$가 늘 이웃이면 $v$와 $w$가 $X$ 안에서 이어진다고 하자.

1. $F$가 $P$의 진면이고 $X = \operatorname{ext} P - \operatorname{ext} F$이면, $X$는 공집합이 아니고 $X$의 어느 두 점도 $X$ 안에서 이어짐을 보여라.
2. $P$의 꼭짓점 하나를 지우거나 이웃한 두 꼭짓점을 지우면, 남은 꼭짓점 가운데 어느 둘도 남은 꼭짓점 안에서 이어지는가?
3. 이웃하지 않은 두 꼭짓점을 지웠을 때 남은 꼭짓점이 이어지지 않는 예를 들어라.
:::

:::solution
**1.** $\operatorname{ext} F = \operatorname{ext} P$이면 [[face-of-a-polytope|다포체의 면]]의 (1)의 (ii)에 의해 $F = P$이므로, $F$가 진면이면 $X \ne \emptyset$이다. [[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 (5)의 (ii)에 의해, $\operatorname{ext} P$를 가르고 모든 $u \in \operatorname{ext} F$와 모든 $w \in X$에서 $\langle c, u \rangle < \langle c, w \rangle$인 $c$가 있다. $p$를 $c$에 대한 $P$의 맨 위 꼭짓점이라 하자. $X \ne \emptyset$이고 $X$의 점의 값은 $\operatorname{ext} F$의 점의 값보다 크므로 $p \in X$이다.

$w \in X$라 하자. $w \ne p$이면 그 항목의 (3)의 (ii)에 의해 $w$를 품는 모서리 가운데 $w$에서 내려가지 않는 것이 있고, 그것은 올라간다. 그 다른 끝점 $w'$에서는 $\langle c, w' \rangle > \langle c, w \rangle$이므로 $w' \notin \operatorname{ext} F$, 곧 $w' \in X$이다. 이 걸음을 되풀이하면 $\langle c, \cdot \rangle$의 값이 계속 커지고 꼭짓점은 유한 개이므로 언젠가 멈추며, 멈추는 곳은 $p$뿐이다. 따라서 $X$의 모든 점은 $X$ 안에서 $p$와 이어진다. $v, w \in X$이면 $v$에서 $p$로 가는 열 뒤에 $w$에서 $p$로 가는 열을 거꾸로 이어 붙이면 된다.

**2.** 남은 꼭짓점이 있으면 그렇다. 꼭짓점 $v$는 면 $\{v\}$의 꼭짓점 전부이고, $\dim P \ge 1$이므로 $\{v\}$는 진면이다. 이웃한 두 꼭짓점은 모서리의 꼭짓점 전부이다. 그 모서리가 $P$와 다르면 진면이므로 1을 쓸 수 있다. 모서리가 $P$ 자신이면 남은 꼭짓점이 없으므로 확인할 것이 없다.

**3.** $P = [0, 1]^2$에서 이웃하지 않은 $(0, 0)$과 $(1, 1)$을 지우면 $(1, 0)$과 $(0, 1)$이 남는다. 둘을 잇는 선분은 $P$의 모서리가 아니므로 둘은 이웃이 아니고, 남은 꼭짓점 안에서 이어지지 않는다. $(0, 0)$과 $(1, 1)$을 꼭짓점 전부로 갖는 진면이 없으므로 1과 어긋나지 않는다.
:::

:::exercise[곱의 h-벡터]
$m$, $n$은 자연수이고 $P \subseteq \mathbb{R}^m$은 $d$차원 단순 다포체, $Q \subseteq \mathbb{R}^n$은 $e$차원 단순 다포체이다. [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown y$로 $P \times Q = \{x \frown y : x \in P,\ y \in Q\}$라 하자. $P \times Q$가 $d + e$차원 다포체라는 것은 써도 된다.

1. $P \times Q$의 꼭짓점은 정확히 $P$의 꼭짓점 $v$와 $Q$의 꼭짓점 $w$에 대한 $v \frown w$이고, $v \frown w$를 품는 모서리는 정확히 $v$를 품는 $P$의 모서리 $E$에 대한 $E \times \{w\}$와 $w$를 품는 $Q$의 모서리 $E'$에 대한 $\{v\} \times E'$임을 보여라. $P \times Q$가 단순 다포체임을 끌어내라.
2. $0 \le k \le d + e$에서 다음을 보여라. 합은 $0 \le i \le d$, $0 \le j \le e$, $i + j = k$인 $(i, j)$ 전체에 걸친다.
   $$
   h_k(P \times Q) = \sum_{i + j = k} h_i(P)\,h_j(Q)
   $$
3. $r$은 자연수이고 $\Delta$는 $r$차원 기하적 단체이다. $\Delta \times \Delta$의 $h$-벡터와 꼭짓점의 수를 구하고, 패싯이 $2r + 2$개인 $2r$차원 단순 다포체의 꼭짓점은 $\Delta \times \Delta$의 꼭짓점보다 많을 수 없음을 보여라.
:::

:::solution
**1.** $a \in \mathbb{R}^m$, $a' \in \mathbb{R}^n$이면 $\langle a \frown a', x \frown y \rangle = \langle a, x \rangle + \langle a', y \rangle$이고, 두 항은 따로 가장 커질 수 있으므로
$$
\begin{aligned}
&\operatorname{Fc}_{P \times Q}(a \frown a') \\
&\quad = \operatorname{Fc}_P(a) \times \operatorname{Fc}_Q(a')
\end{aligned}
$$
이다. 따라서 $P \times Q$의 공집합이 아닌 면은 정확히 $P$, $Q$의 공집합이 아닌 면 $F$, $G$에 대한 $F \times G$이다.

$F \times G$의 차원이 $0$인 것은 정확히 한 점일 때, 곧 $F$와 $G$가 모두 한 점일 때이다. 이것이 꼭짓점에 관한 주장이다. $F \times G$가 모서리이면 꼭짓점이 정확히 둘이고, 그 수는 $|\operatorname{ext} F| \cdot |\operatorname{ext} G|$이므로 하나는 $2$이고 하나는 $1$이다. [[polytope|다포체]]의 (3)의 (ii)와 (2)에 의해 꼭짓점이 둘인 다포체는 선분이고 하나인 다포체는 점이므로, 모서리는 $E \times \{w\}$나 $\{v\} \times E'$의 꼴이다. 거꾸로 이 두 꼴은 서로 다른 두 점을 잇는 선분이므로 모서리이다.

$v \frown w$를 품는 모서리는 $v$를 품는 $P$의 모서리 $d$개와 $w$를 품는 $Q$의 모서리 $e$개에서 나오므로 $d + e$개이다. $d + e \ge 1$이면 [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 (1)에 의해 $P \times Q$는 단순 다포체이다. $d + e = 0$이면 $P \times Q$는 한 점이므로 (6)에 의해 단순 다포체이다.

**2.** [[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 (1)에 의해 $\operatorname{ext} P$를 가르는 $a$와 $\operatorname{ext} Q$를 가르는 $a'$이 있다. 자연수 $s$에 대하여 $c = a \frown (sa')$으로 두면 $v \frown w$에서의 값은 $\langle a, v \rangle + s\langle a', w \rangle$이다. 서로 다른 두 꼭짓점 $v \frown w$, $v' \frown w'$을 보자. $w = w'$이면 $v \ne v'$이므로 두 값은 늘 다르다. $w \ne w'$이면 $\langle a', w \rangle \ne \langle a', w' \rangle$이므로 두 값이 같은 $s$는 많아야 하나이다. 꼭짓점의 짝은 유한 개이므로, 모든 짝에서 두 값이 다른 자연수 $s$가 있다. 이 $s$로 만든 $c$는 $\operatorname{ext}(P \times Q)$를 가른다.

모서리 $\operatorname{conv}\{v, v'\} \times \{w\}$는 정확히 $\langle a, v' \rangle < \langle a, v \rangle$일 때 $v \frown w$에서 내려가고, $s > 0$이므로 $\{v\} \times \operatorname{conv}\{w, w'\}$은 정확히 $\langle a', w' \rangle < \langle a', w \rangle$일 때 내려간다. 따라서 1에 의해
$$
\begin{aligned}
&\operatorname{down}_c(v \frown w, P \times Q) \\
&\quad = \operatorname{down}_a(v, P) + \operatorname{down}_{a'}(w, Q)
\end{aligned}
$$
이다. 이 값이 $k$인 $(v, w)$를 $i = \operatorname{down}_a(v, P)$와 $j = \operatorname{down}_{a'}(w, Q)$의 값으로 나누어 세면 주장이 나온다. [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]의 (3)에 의해 $h$-벡터는 가르는 벡터와 상관없기 때문이다.

**3.** [[h-vector-of-a-simplicial-polytope|단체 다포체의 h-벡터]]의 (2)에 의해 $\Delta$의 $h$-벡터의 성분은 모두 $1$이다. 2에 의해 $h_k(\Delta \times \Delta)$는 $0 \le i, j \le r$이고 $i + j = k$인 $(i, j)$의 수이므로, $k \le r$이면 $k + 1$이고 $k \ge r$이면 $2r - k + 1$이다. $r = 2$이면 $(1, 2, 3, 2, 1)$이다. 꼭짓점은 1에 의해 $(r + 1)^2$개이다. [[dehn-sommerville-relations|덴–서머빌 관계]]의 (4)에 의해 패싯은 $h_1 + 2r = 2r + 2$개이다.

$R$이 패싯이 $2r + 2$개인 $2r$차원 단순 다포체라 하자. [[polar-of-a-polytope|극쌍대]]의 (5)의 (i)이 주는 $2r$차원 다포체 $R'$은 단순 다포체와 단체 다포체의 (5)의 (i)에 의해 단체 다포체이고, 꼭짓점은 $2r + 2$개, 패싯의 수는 $R$의 꼭짓점의 수이다. [[upper-bound-theorem-for-simplicial-polytopes|단체 다포체의 위 한계 정리]]의 (4)를 차원 $2r$, 꼭짓점 $2r + 2$개로 쓰면 $R'$의 패싯은
$$
\begin{aligned}
&\sum_{i=0}^{2r} C(1 + i^{\ast}, i^{\ast}) = \sum_{i=0}^{2r} (i^{\ast} + 1) \\
&\quad = 2(1 + 2 + \cdots + r) + (r + 1) \\
&\quad = r(r + 1) + (r + 1) = (r + 1)^2
\end{aligned}
$$
개 이하이다. $i^{\ast}$는 $i$와 $2r - i$ 가운데 크지 않은 것이므로, $i = r$에서 $r$이고 $0, \dots, r - 1$은 두 번씩 나온다. 따라서 $R$의 꼭짓점은 $(r + 1)^2$개 이하이다.
:::

:::exercise[4차원 단순 다포체의 꼭짓점의 수의 위 한계]
$P$는 패싯이 $l$개인 $4$차원 단순 다포체이다.

1. $P$의 꼭짓점은 $\tfrac{l(l - 3)}{2}$개 이하임을 보여라.
2. 1에서 등호가 성립하는 것은 정확히 $P$의 어느 두 패싯도 서로 만날 때임을 보여라.
3. $[0, 1]^4$에서 1의 두 수를 견주고, 2의 조건이 어떻게 깨지는지 말하라.
:::

:::solution
**1.** [[polar-of-a-polytope|극쌍대]]의 (5)의 (i)에 의해 $4$차원 다포체 $P'$과, 포함 관계를 뒤집고 $\dim \delta(F) = 3 - \dim F$인 전단사 $\delta : \mathscr{F}(P) \to \mathscr{F}(P')$이 있다. [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 (5)의 (i)에 의해 $P'$은 단체 다포체이다. $P'$의 꼭짓점은 $l$개이고 $P'$의 패싯의 수는 $P$의 꼭짓점의 수 $f_0(P)$이다. 극쌍대의 (5)의 (ii)에 의해 $l \ge 5$이다.

[[upper-bound-theorem-for-simplicial-polytopes|단체 다포체의 위 한계 정리]]의 (4)를 차원 $4$, 꼭짓점 $l$개로 쓴다. $i = 0, 1, 2, 3, 4$에서 $i^{\ast}$는 차례로 $0, 1, 2, 1, 0$이므로
$$
\begin{aligned}
f_0(P) &\le 2 + 2\,C(l - 4, 1) \\
&\qquad + C(l - 3, 2) \\
&= 2(l - 3) + \tfrac{(l - 3)(l - 4)}{2} \\
&= \tfrac{l(l - 3)}{2}
\end{aligned}
$$
이다.

**2.** $T \subseteq \mathbb{R}$가 $|T| = l$인 유한집합이면 1의 위 한계는 $C_4(T)$의 패싯의 수이다. 등호가 성립한다는 것은 $f_3(P') = f_3(C_4(T))$라는 말이다. $d = 4$이면 위 한계 정리의 (5)에서 $r = 2$이고 $k = 4$는 $2 \le k \le 4$를 만족하므로, (5)의 (c)와 (d)에 의해 등호는 정확히 $P'$의 서로 다른 두 꼭짓점 $v'$, $w'$마다 $\operatorname{conv}\{v', w'\}$이 $P'$의 면일 때 성립한다. $|S| = 1$인 경우는 꼭짓점이므로 늘 성립한다.

$P'$의 두 꼭짓점은 $P$의 두 패싯 $G_1$, $G_2$로 $\{v'\} = \delta(G_1)$, $\{w'\} = \delta(G_2)$로 쓰인다. $\operatorname{conv}\{v', w'\}$이 면인 것이 정확히 $G_1 \cap G_2 \ne \emptyset$일 때임을 보이면 된다.

- $K = \operatorname{conv}\{v', w'\}$이 면이라 하자. $\dim K = 1$이므로 $K \ne P'$이고 $K = \delta(F)$인 $F$는 공집합이 아니다. $\delta$가 순서를 뒤집으므로 $F \subseteq G_1$이고 $F \subseteq G_2$이다. 따라서 $G_1 \cap G_2 \ne \emptyset$이다.
- $F = G_1 \cap G_2 \ne \emptyset$이라 하자. $F$는 $P$의 면이고, $\delta(F)$는 $v'$과 $w'$을 품으며 $P' = \delta(\emptyset)$과 다른 $P'$의 진면이다. $P'$은 단체 다포체이므로 단순 다포체와 단체 다포체의 (4)의 (ii)에 의해 $\operatorname{conv}\{v', w'\}$은 면이다.

**3.** $[0, 1]^4$는 패싯이 $8$개이고 꼭짓점이 $16$개이다. 위 한계는 $\tfrac{8 \cdot 5}{2} = 20$이므로 등호가 아니다. $x_i = 0$이 정하는 패싯과 $x_i = 1$이 정하는 패싯이 만나지 않는다.
:::

:::exercise[패싯의 패싯을 세어 면의 수 구하기]
$P$는 $4$차원 단순 다포체이고 $F_1, \dots, F_l$은 $P$의 서로 다른 패싯 전부이다. $3$차원 다포체 $F_j$의 패싯이 $l_j$개이고 $S = l_1 + \cdots + l_l$이라 하자.

1. $h(P)$를 $l$과 $S$로 나타내라.
2. $P$의 꼭짓점, 모서리, $2$차원 면의 수를 $l$과 $S$로 나타내라.
3. $P$의 패싯이 $120$개이고 저마다 $2$차원 면을 $12$개 갖는다고 하자. $P$의 꼭짓점, 모서리, $2$차원 면의 수를 구하라. 그리고 이 값이 [[facet-sums-of-h-vectors|패싯의 h-벡터의 합]]의 (3)의 $i = 1$인 부등식을 만족함을 확인하라.
:::

:::solution
**1.** [[dehn-sommerville-relations|덴–서머빌 관계]]의 (1)과 (4)에 의해 $h_0(P) = h_4(P) = 1$이고 $h_1(P) = h_3(P) = l - 4$이다. [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 (3)에 의해 $F_j$는 $3$차원 단순 다포체이므로 $h_1(F_j) = l_j - 3$이다. 패싯의 h-벡터의 합의 (1)을 $i = 1$로 쓰면
$$
\begin{aligned}
S - 3l &= \sum_{j=1}^{l} h_1(F_j) \\
&= 2h_2(P) + 3h_1(P) \\
&= 2h_2(P) + 3(l - 4)
\end{aligned}
$$
이다. 따라서 $h_2(P) = \tfrac{S}{2} - 3l + 6$이고
$$
\begin{aligned}
h(P) = \bigl(&1,\ l - 4,\ \tfrac{S}{2} - 3l + 6, \\
&l - 4,\ 1\bigr)
\end{aligned}
$$
이다.

**2.** [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]의 (2)에 의해
$$
\begin{aligned}
f_0(P) &= h_0 + h_1 + h_2 + h_3 + h_4 \\
&= 2 + 2(l - 4) + \tfrac{S}{2} - 3l + 6 \\
&= \tfrac{S}{2} - l
\end{aligned}
$$
이다. 같은 방법으로
$$
\begin{aligned}
f_1(P) &= h_1 + 2h_2 + 3h_3 + 4h_4 \\
&= 4(l - 4) \\
&\qquad + (S - 6l + 12) + 4 \\
&= S - 2l, \\
f_2(P) &= h_2 + 3h_3 + 6h_4 \\
&= \tfrac{S}{2} - 3l + 6 + 3(l - 4) + 6 \\
&= \tfrac{S}{2}
\end{aligned}
$$
이다. 마지막 식은 $2$차원 면마다 그것을 품는 패싯이 둘이라는 것으로 바로 셀 수도 있다.

**3.** $l = 120$이고 $S = 120 \cdot 12 = 1440$이므로
$$
\begin{aligned}
f_0(P) &= 720 - 120 = 600, \\
f_1(P) &= 1440 - 240 = 1200, \\
f_2(P) &= 720
\end{aligned}
$$
이다. $600 - 1200 + 720 - 120 = 0$이므로 오일러 관계와 맞는다.

$h_1(P) = 116$이고 $h_2(P) = 720 - 360 + 6 = 366$이다. $d = 4$, $i = 1$이면 부등식은 $2h_2(P) \le (l - 3)h_1(P)$이고, $732 \le 117 \cdot 116 = 13572$이므로 성립한다.
:::
