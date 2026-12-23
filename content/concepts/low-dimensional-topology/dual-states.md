---
title: 쌍대 상태의 원의 개수
title_en: Dual States
aliases: [쌍대 상태, 상태의 원의 개수의 합, 떨어진 부분의 수, dual state, dual state lemma, Kauffman state circles]
kind: theorem
field: low-dimensional-topology
msc: ["57K14", "57K10"]
level: undergrad
summary: 모든 교차점의 풀기를 반대로 바꾼 상태를 쌍대 상태라 한다. 한 상태와 그 쌍대 상태의 원의 개수를 더하면, 교차점의 개수에 떨어진 부분의 수의 두 배를 더한 것을 넘지 못한다. 원의 개수가 떨어진 부분의 수와 같은 상태가 언제나 있다는 것도 증명한다. 평면이라는 가정은 쓰지 않는다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, mathematical-induction, equivalence-relation, equivalence-class, finite-set, number-of-elements-is-unique, subset-of-finite-set, orbits-of-a-permutation, graph, walk-and-path-in-a-graph, components-of-a-graph, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, unoriented-diagram-and-smoothing, faces-of-a-diagram]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Lemma V.3.13 (1), p. 48, (2), p. 49; Lemma V.3.14 와 그 앞의 Hint, Exercise V.3.15, p. 49"
    checked: original
    note: "출처는 연결된 다이어그램의 상태 s 와 쌍대 상태 s⋆(i) = −s(i) 에 대하여 |s⋆D| + |sD| ≤ n(D) + 2 라고 진술한다. 조각이 하나이고 교차점 없는 원이 없을 때의 (3)이다. 이어지는 (2)는 모든 값이 1 인 상태와 그 쌍대 상태에서 부등식이 등호가 아닐 조건을 적는다. 출처는 증명 대신 두 색으로 칠한 그래프의 말로 옮기라는 힌트를 주고, 그 그래프의 부등식을 증명하다가 나머지를 연습문제로 남긴다. 이 항목은 그래프로 옮기지 않고, 교차점을 하나씩 풀면서 이어진 것끼리의 류를 세어 증명한다. 그래서 평면이 아닌 다이어그램에도 그대로 맞는다. 출처도 그래프의 보조정리가 평면이 아닌 그래프에서 성립한다고 덧붙인다."
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Lemma V.3.10 의 증명, p. 48"
    checked: original
    note: "출처는 모든 값이 1 인 상태에서 다른 상태로 한 교차점씩 바꾸어 가며 원의 개수가 하나씩 변한다고 적는다. (4)는 이것을 아무 두 상태 사이에서 적은 것이다. 출처의 평면 다이어그램에서는 한 번 바꿀 때 원의 개수가 꼭 1 변하지만, 이 사이트의 다이어그램에서는 변하지 않을 수도 있다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "7.3절, pp. 19, 21–23 (dual state 의 정의, Proposition 28 (i)과 증명, Lemma 29)"
    checked: original
    note: "출처는 곡면 위의 그림에서 줄어드는 원의 개수 t 에 대하여 t(S) + t(S^∨) ≤ c(D) + 2|D| − r(D) 를 보인다. S^∨ 는 쌍대 상태, |D| 는 그림의 연결된 부분의 개수(이 항목의 떨어진 부분의 수), r(D) 는 그림이 곡면의 호몰로지에서 이루는 부분의 차원이다. 평면에서는 r(D) = 0 이라 (3)과 같은 식이다. 증명은 교차점 하나를 그림이 이어진 채로 남도록 풀고, 쌍대 상태 쪽에서는 원의 개수가 많아야 1 변한다는 것을 쓰는 귀납이다. (3)의 증명도 이 길이다. 이 항목은 곡면 안에서 줄어드는지를 따지지 않고 모든 원을 센다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
방향을 잊은 다이어그램 $U = (C, \alpha, k)$, 끝의 집합 $K_C$와 $K_c$, 짝 $\lambda_v$, "이어져 있다"와 류의 개수 $\operatorname{nc}(X; J)$, 상태 $s : C \to \{1, -1\}$, $J_{U,s}$와 원의 개수 $|sU|$, 다이어그램 $D$의 $D^{\flat}$과 $|sD|$는 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 것이다. 다이어그램 $D$의 조각과 그 개수 $\operatorname{pc}(D)$는 [[faces-of-a-diagram|다이어그램의 면]]의 것이다.

**쌍대 상태.** $U$의 상태 $s$에 대하여, 모든 교차점 $c$에서 값이 $-s(c)$인 상태를 $-s$로 쓰고 $s$의 **쌍대 상태**(dual state)라 한다. $-(-s) = s$이다.

**떨어진 부분의 수.** 한 교차점의 네 끝을 모두 잇는 쌍의 집합
$$
\begin{aligned}
J_U = {} & \{(x, \alpha(x)) : x \in K_C\} \\
& \cup \{(x, y) : c \in C,\ x, y \in K_c\}
\end{aligned}
$$
에 대하여 $\operatorname{pc}(U) = \operatorname{nc}(K_C; J_U)$로 두고, 이것을 $U$의 조각의 개수라 한다. 아래 (1)에 의해 다이어그램의 조각의 개수와 맞는다. 조각의 개수에 교차점 없는 원의 개수를 더한 수
$$
\operatorname{sp}(U) = \operatorname{pc}(U) + k
$$
를 $U$의 **떨어진 부분의 수**(number of split parts)라 한다. 다이어그램 $D$에 대해서는 $\operatorname{sp}(D) = \operatorname{sp}(D^{\flat})$으로 둔다.

다음이 성립한다. $s$, $t$는 $U$의 상태이다.

1. (떨어진 부분의 수) $\operatorname{sp}(U) \ge 1$이다. $D = (C, \varepsilon, \nu, k)$가 다이어그램이면 $\operatorname{pc}(D^{\flat}) = \operatorname{pc}(D)$이고 $\operatorname{sp}(D) = \operatorname{pc}(D) + k$이다. 특히 매듭 다이어그램에서는 $\operatorname{sp}(D) = 1$이다.
2. (원의 개수의 아래 한계) 모든 상태에서 $|sU| \ge \operatorname{sp}(U)$이고, $|sU| = \operatorname{sp}(U)$인 상태 $s$가 하나 이상 있다.
3. (쌍대 상태의 부등식)
   $$
   \begin{aligned}
   &|sU| + |(-s)U| \\
   &\quad \le |C| + 2\operatorname{sp}(U)
   \end{aligned}
   $$
   이다.
4. (두 상태의 차) $s$와 $t$의 값이 다른 교차점이 꼭 $j$개이면 $|tU| \le |sU| + j$이고 $|sU| \le |tU| + j$이다.
5. (등호일 때) (3)에서 등호가 성립하고 $|tU| = \operatorname{sp}(U)$이면, $s$와 $t$의 값이 다른 교차점은 꼭 $|sU| - \operatorname{sp}(U)$개이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 짝수와 홀수, 정수끼리의 합이 정수라는 것은 [[even-and-odd]]를 쓴다.
:::

:::english
Unoriented diagrams $U = (C, \alpha, k)$, their states $s$, the sets $J_{U,s}$, the numbers of circles $|sU|$ and the class numbers $\operatorname{nc}(X; J)$ are as in the entry on unoriented diagrams and smoothings; the pieces of a diagram $D$ are as in the entry on faces.

**Dual states.** For a state $s$ of $U$, the *dual state* $-s$ takes the value $-s(c)$ at every crossing $c$. Clearly $-(-s) = s$.

**Split parts.** Let $J_U$ consist of the pairs $(x, \alpha(x))$ for $x \in K_C$ and all pairs $(x, y)$ with $x, y \in K_c$, $c \in C$. Put $\operatorname{pc}(U) = \operatorname{nc}(K_C; J_U)$, the number of pieces of $U$, and let $\operatorname{sp}(U) = \operatorname{pc}(U) + k$ be the *number of split parts* of $U$. For a diagram $D$ put $\operatorname{sp}(D) = \operatorname{sp}(D^\flat)$.

Let $s$, $t$ be states of $U$.

1. We have $\operatorname{sp}(U) \ge 1$. For a diagram $D = (C, \varepsilon, \nu, k)$, $\operatorname{pc}(D^\flat) = \operatorname{pc}(D)$ and $\operatorname{sp}(D) = \operatorname{pc}(D) + k$. In particular $\operatorname{sp}(D) = 1$ for a knot diagram.
2. Every state satisfies $|sU| \ge \operatorname{sp}(U)$, and there is at least one state with $|sU| = \operatorname{sp}(U)$.
3. $|sU| + |(-s)U| \le |C| + 2\operatorname{sp}(U)$.
4. If $s$ and $t$ differ at exactly $j$ crossings, then $|tU| \le |sU| + j$ and $|sU| \le |tU| + j$.
5. If equality holds in 3 and $|tU| = \operatorname{sp}(U)$, then $s$ and $t$ differ at exactly $|sU| - \operatorname{sp}(U)$ crossings.
:::

## 직관

네거리가 여럿인 마을에서 네거리마다 길목 넷을 둘씩 잇는 공사를 합니다. 잇는 방법은 A와 B 두 가지입니다. 모두 고치고 나면 순환도로가 몇 개 남습니다. 순환도로를 많이 만들고 싶다면 네거리마다 방법을 잘 골라야 합니다. 그런데 어떤 계획에서 순환도로가 아주 많이 나왔다면, 모든 네거리에서 방법을 뒤집은 계획에서는 많이 나올 수 없습니다. (3)이 말하는 것이 이것입니다. 두 계획의 순환도로의 개수는 합쳐서 $|C| + 2$를 넘지 못합니다. 마을이 이어져 있을 때의 이야기이고, 떨어진 마을이 여럿이면 $2$를 마을의 개수만큼 더합니다.

까닭은 이렇습니다. 네거리 하나만 먼저 고친다고 합시다. A로도 B로도 고칠 수 있는데, 둘 가운데 적어도 하나는 마을을 두 동강 내지 않습니다. 네거리를 치웠을 때 마을은 많아야 둘로 갈라지고, 갈라진다면 길목은 두 개씩 나뉩니다. 갈라진 두 쪽을 다시 잇지 못하는 것은 같은 쪽의 길목끼리 짝짓는 방법뿐인데, A와 B 가운데 그런 방법은 많아야 하나입니다. 길목이 짝수 개씩 나뉘는 것은 길마다 끝이 둘이기 때문입니다.

그러니 한쪽 계획은 마을을 이은 채로 네거리를 하나 줄입니다. 다른 쪽 계획은 이 네거리에서 손해를 보아도 순환도로가 하나 더 많을 뿐입니다. 네거리가 하나 줄 때마다 두 계획을 합쳐 많아야 하나를 더 얻으므로, 끝까지 가면 $|C|$에 처음의 $2$를 더한 만큼입니다.

(2)의 뒷부분은 같은 논법을 한쪽 계획에만 쓴 것입니다. 네거리마다 마을을 가르지 않는 방법을 고르면 순환도로는 마을마다 하나만 남습니다.

(5)는 등호가 드러내는 규칙성입니다. 합이 꽉 차 있으면, 원이 가장 적은 상태들은 모두 $s$에서 같은 거리만큼 떨어져 있습니다.

## 증명

:::idea
교차점 몇 개만 풀고 나머지에서는 네 끝을 모두 이어 둔 중간 단계의 류를 센다. 풀지 않은 교차점 하나를 풀 때, 1과 −1 가운데 적어도 하나는 류의 개수를 그대로 둔다. (2)는 이것을 되풀이한 것이고, (3)은 이것과 한 교차점의 값을 바꾸면 원의 개수가 많아야 1 변한다는 것을 합친 귀납법이다.
:::

:::hint
교차점 $c$의 끝들을 잇지 않은 채로 류를 만들면, 한 류에 든 $c$의 끝은 짝수 개입니다. 왜 그럴까요?
:::

:::hint
$(c, 0)$이 $(c, 1)$과 이미 이어져 있다면 $c$에서 $1$과 $-1$ 가운데 어느 값을 골라야 네 끝이 모두 이어질까요? $(c, 0)$이 $(c, 3)$과 이어져 있을 때는요?
:::

:::proof
[[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]를 아래에서 "풀기 항목"으로 줄여 쓴다.

**중간 단계.** $R \subseteq C$이고 $r : R \to \{1, -1\}$이라 하자. 다음 세 가지 쌍을 모은 집합을 $J(R, r)$로 쓴다.

- $x \in K_C$마다 $(x, \alpha(x))$
- $c \in R$, $x \in K_c$마다 $(x, \lambda_{r(c)}(x))$
- $c \in C - R$, $x, y \in K_c$마다 $(x, y)$

$N(R, r) = \operatorname{nc}(K_C; J(R, r))$로 둔다. $R = \emptyset$이면 $J(\emptyset, r) = J_U$이고 $N(\emptyset, r) = \operatorname{pc}(U)$이다. $R = C$이고 $r = s$이면 $J(C, s) = J_{U,s}$이고 $N(C, s) + k = |sU|$이다.

**보조정리.** $c \in C - R$이면, $v = 1$과 $v = -1$ 가운데 적어도 하나에 대하여 다음이 성립한다. $r$을 $c$에서 $v$로 넓힌 함수를 $r_v : R \cup \{c\} \to \{1, -1\}$이라 할 때
$$
N(R \cup \{c\}, r_v) = N(R, r)
$$
이다.

*증명.* $J(R, r)$에서 $x, y \in K_c$인 셋째 꼴의 쌍을 뺀 것을 $J_0$이라 하자. 곧 $J_0$은 $\alpha$의 쌍과, $c$가 아닌 교차점에서 정한 쌍으로 되어 있다. $B$가 $J_0$으로 이어진 것끼리의 류라 하자. $B$에 든 $c$의 끝의 개수가 짝수임을 보인다.

- $x \in B$이면 $\alpha(x) \in B$이고, $\alpha(\alpha(x)) = x$, $\alpha(x) \ne x$이다. 따라서 $B$는 서로소인 두 원소 집합 $\{x, \alpha(x)\}$들로 나뉘고 $|B|$는 짝수이다.
- $d \in R$이면 $x \in B \cap K_d$일 때 $\lambda_{r(d)}(x) \in B \cap K_d$이고, $\lambda_{r(d)}$도 두 번 하면 제자리로 오며 움직이지 않는 끝이 없다. 따라서 $|B \cap K_d|$는 짝수이다.
- $d \in C - R$이고 $d \ne c$이면 $K_d$의 네 끝은 서로 이어져 있으므로 $B \cap K_d$는 공집합이거나 $K_d$이고, $|B \cap K_d|$는 $0$ 또는 $4$이다.

$B$는 $d \in C$에 대한 $B \cap K_d$들의 합집합이고 이들은 서로소이므로, $|B \cap K_c|$는 짝수에서 짝수들을 뺀 것, 곧 짝수이다.

이제 $(c, 0)$이 든 류 $B$를 보자. $|B \cap K_c|$는 $0$이 아닌 짝수이므로 $B$에는 $c$의 다른 끝이 있다. 다음 셋 가운데 적어도 하나가 성립한다.

- $(c, 1) \in B$일 때 $v = -1$로 둔다. $(c, 2)$와 $(c, 3)$은 $J_0$으로 이어져 있다. $(c, 2)$가 든 류가 $B$이면 $|B \cap K_c| \ge 3$이고 짝수이므로 $B$는 $K_c$를 포함한다. $B$가 아니면 그 류는 $c$의 끝을 $(c, 0)$, $(c, 1)$ 밖에서 짝수 개 가지므로 $(c, 3)$도 갖는다. 여기에 $\lambda_{-1}$의 쌍, 곧 $(c, 1)$과 $(c, 2)$, $(c, 3)$과 $(c, 0)$을 더하면 네 끝이 모두 이어진다.
- $(c, 3) \in B$일 때 $v = 1$로 둔다. 같은 까닭으로 $(c, 1)$과 $(c, 2)$가 이어져 있고, $\lambda_1$의 쌍, 곧 $(c, 0)$과 $(c, 1)$, $(c, 2)$와 $(c, 3)$을 더하면 네 끝이 모두 이어진다.
- $(c, 2) \in B$일 때 $v = 1$로 둔다. 같은 까닭으로 $(c, 1)$과 $(c, 3)$이 이어져 있고, $\lambda_1$의 쌍을 더하면 네 끝이 모두 이어진다.

이렇게 고른 $v$에서 $J(R \cup \{c\}, r_v)$는 $J_0$에 $c$에서의 $\lambda_v$의 쌍을 더한 것이므로, $K_c$의 네 끝은 $J(R \cup \{c\}, r_v)$로 모두 이어져 있다. 따라서 $J(R, r)$의 쌍은 모두 $J(R \cup \{c\}, r_v)$로 이어져 있다. 거꾸로 $\lambda_v$의 쌍은 $K_c$의 두 끝이므로 $J(R \cup \{c\}, r_v) \subseteq J(R, r)$이다. 풀기 항목의 1의 (i)에 의해 두 집합이 주는 류는 같고, 개수도 같다.

**(1)** $C = \emptyset$이면 $k \ge 1$이므로 $\operatorname{sp}(U) \ge 1$이다. $C \ne \emptyset$이면 $K_C \ne \emptyset$이므로 $\operatorname{pc}(U) \ge 1$이다. $D$를 다이어그램이라 하자. $C = \emptyset$이면 $\operatorname{pc}(D^{\flat}) = 0 = \operatorname{pc}(D)$이다. $C \ne \emptyset$이면 $(c, i)$를 $c$로 보내는 전사 $f : K_C \to C$를 생각한다. $f$의 값이 같은 두 끝은 $J_{D^{\flat}}$으로 이어져 있으므로, 풀기 항목의 1의 (ii)에 의해 $\operatorname{pc}(D^{\flat}) = \operatorname{nc}(C; J')$이다. 여기서 $J'$은 $J_{D^{\flat}}$의 쌍을 $f$로 옮긴 것이고, $(c, c)$ 꼴의 쌍과, $\alpha_D(\operatorname{out}(p)) = \operatorname{in}(\nu(p))$에서 오는 ($p$의 교차점, $\nu(p)$의 교차점) 꼴의 쌍과 그 자리를 맞바꾼 쌍으로 되어 있다. 이 가운데 두 자리가 다른 것은 [[faces-of-a-diagram|다이어그램의 면]]의 그래프 $G_D$에서 인접한 두 교차점의 순서쌍 전체이다. 따라서 $J'$으로 이어져 있다는 것은 $G_D$에 두 교차점을 잇는 [[walk-and-path-in-a-graph|걸음]]이 있다는 것과 같고, 류는 $G_D$의 [[components-of-a-graph|연결 성분]], 곧 $D$의 조각이다. $D$가 매듭 다이어그램이면, $C = \emptyset$이고 $k = 1$이거나 $\nu$의 궤도가 하나이고 $k = 0$이다. 앞의 경우 $\operatorname{sp}(D) = 0 + 1$이고, 뒤의 경우 다이어그램의 면의 (4)의 (iii)에 의해 $\operatorname{sp}(D) = 1 + 0$이다.

**(2)** $J_{U,s} \subseteq J_U$이므로 $J_{U,s}$로 이어진 두 끝은 $J_U$로 이어져 있다. 따라서 $x$의 $J_{U,s}$에 대한 류에 $x$의 $J_U$에 대한 류를 대응시키는 함수가 잘 정의되고 전사이다. 그러므로 $\operatorname{nc}(K_C; J_{U,s}) \ge \operatorname{pc}(U)$이고, 양변에 $k$를 더하면 첫 주장이다. 둘째 주장은 $R = \emptyset$에서 시작해 보조정리를 되풀이해 얻는다. 곧 $|R|$에 대한 [[mathematical-induction|귀납법]]으로, $0 \le m \le |C|$인 모든 $m$에서 $|R| = m$이고 $N(R, r) = \operatorname{pc}(U)$인 $R$과 $r$이 있다. $m = |C|$이면 $R = C$이고, $s = r$은 $|sU| = N(C, s) + k = \operatorname{sp}(U)$인 상태이다.

**(3)** 더 일반적으로 다음을 보인다. $R \subseteq C$이고 $r : R \to \{1, -1\}$이며, 두 상태 $s$, $t$가 $R$에서는 모두 $r$과 같고 $C - R$의 모든 교차점에서는 $t(c) = -s(c)$라 하자. $j = |C - R|$이면
$$
\begin{aligned}
&N(C, s) + N(C, t) \\
&\quad \le j + 2N(R, r)
\end{aligned}
$$
이다. $j$에 대한 귀납법을 쓴다. $j = 0$이면 $s = t = r$이고 양변이 같다. $j \ge 1$이고 $j - 1$에서 성립한다고 하자. $c \in C - R$을 하나 잡고 보조정리의 $v$를 잡는다. $s(c)$와 $t(c)$ 가운데 꼭 하나가 $v$이고, 부등식은 $s$와 $t$를 맞바꾸어도 같으므로 $s(c) = v$라 해도 된다. $t$의 $c$에서의 값만 $v$로 바꾼 상태를 $t'$이라 하자. 풀기 항목의 3에 의해 $|tU| \le |t'U| + 1$이고, 양변에서 $k$를 빼면 $N(C, t) \le N(C, t') + 1$이다. $s$와 $t'$은 $R \cup \{c\}$에서 모두 $r_v$와 같고 나머지 $j - 1$개의 교차점에서 부호가 반대이다. 귀납 가정과 보조정리에 의해
$$
\begin{aligned}
&N(C, s) + N(C, t) \\
&\ \le N(C, s) + N(C, t') + 1 \\
&\ \le (j - 1) + 2N(R \cup \{c\}, r_v) + 1 \\
&\ = j + 2N(R, r)
\end{aligned}
$$
이다. $R = \emptyset$, $t = -s$로 두면 $N(C, s) + N(C, -s) \le |C| + 2\operatorname{pc}(U)$이고, 양변에 $2k$를 더하면 (3)이다.

**(4)** $s$에서 값이 다른 교차점을 하나씩 $t$의 값으로 바꾸어 $j$번 만에 $t$를 얻는다. 한 번 바꿀 때 원의 개수의 변화는 풀기 항목의 3에 의해 $0$, $1$, $-1$ 가운데 하나이다. $j$에 대한 귀납법으로 $|tU| \le |sU| + j$이고 $|sU| \le |tU| + j$이다.

**(5)** $m = \operatorname{sp}(U)$라 하고 $s$와 $t$의 값이 다른 교차점의 개수를 $j$라 하자. 교차점마다 $t(c)$는 $s(c)$이거나 $-s(c)$이므로, $-s$와 $t$의 값이 다른 교차점은 $|C| - j$개이다. (4)에 의해
$$
\begin{aligned}
|sU| &\le m + j, \\
|(-s)U| &\le m + |C| - j
\end{aligned}
$$
이다. 가정에 의해 왼쪽의 두 수를 더한 것은 $|C| + 2m$이고, 이것은 오른쪽의 두 수를 더한 것과 같다. 따라서 두 부등식 모두 등호이고 $j = |sU| - m$이다.
:::

## 예시와 반례

:::example[오른손 세잎매듭의 상태를 짝지어 보기]
[[link-diagram-examples|오른손 세잎매듭]]의 다이어그램은 $|C| = 3$이고 떨어진 부분의 수가 $1$이므로 한계는 $5$입니다. 값이 $1$인 교차점의 개수가 $3, 2, 1, 0$일 때 원의 개수는 차례로 $2, 1, 2, 3$입니다. 쌍대 상태끼리 짝지으면 다음과 같습니다.

| $1$의 개수 | 원의 개수 | 쌍대 상태의 원의 개수 | 합 |
|---|---|---|---|
| $3$ | $2$ | $3$ | $5$ |
| $2$ | $1$ | $2$ | $3$ |

모든 값이 $1$인 상태에서 등호가 성립합니다. 원이 하나인 상태는 값이 $1$인 교차점이 둘인 것뿐이고, 모든 값이 $1$인 상태와는 $2 - 1 = 1$개의 교차점에서 다릅니다. (5)가 말하는 대로입니다.
:::

:::example[떨어진 두 호프 연환]
(O1+ U2+)(O2+ U1+)(O3+ U4+)(O4+ U3+)는 교차점이 넷, 조각이 둘이므로 떨어진 부분의 수가 $2$입니다. 모든 값이 $1$인 상태와 모든 값이 $-1$인 상태의 원은 각각 $4$개이고, $4 + 4 = 4 + 2 \cdot 2$로 등호가 성립합니다. $2\operatorname{sp}$ 자리에 $2$를 쓰면 부등식 $8 \le 6$이 되어 틀립니다.
:::

:::counterexample[늘 등호가 되는 상태가 있는 것은 아니다]
가상 호프 연환 (O1+)(U1+)의 두 상태는 원이 모두 $1$개입니다. 합은 $2$이고 한계는 $1 + 2 = 3$이므로 어느 상태에서도 등호가 성립하지 않습니다. 가상 세잎매듭 O1+ O2+ U1+ U2+에서는 모든 값이 $1$인 상태의 원이 $1$개, 그 쌍대 상태의 원이 $2$개이고, 나머지 두 상태의 원은 $1$개씩입니다. 합은 $3$과 $2$로 한계 $4$에 닿지 못합니다.
:::

## 확인 질문

:::check[교차점이 없을 때]
$C = \emptyset$이고 $k = 3$이면 (2)와 (3)은 무엇을 말하나요?

**답.** 상태는 빈 함수 하나이고 쌍대 상태는 자기 자신입니다. 원은 $3$개, 떨어진 부분의 수도 $0 + 3 = 3$이므로 (2)는 $3 \ge 3$이고, (3)은 $3 + 3 \le 0 + 2 \cdot 3$으로 등호입니다.
:::

:::check[원이 넷인 상태]
교차점이 $5$개인 매듭 다이어그램에서 원의 개수가 $4$인 상태를 하나 찾았습니다. 그 쌍대 상태의 원은 많아야 몇 개인가요? 원이 $7$개인 상태가 있을 수 있나요?

**답.** 매듭 다이어그램이므로 떨어진 부분의 수는 $1$이고 한계는 $5 + 2 = 7$입니다. 쌍대 상태의 원은 많아야 $3$개입니다. 원이 $7$개인 상태가 있다면 그 쌍대 상태의 원은 $0$개 이하여야 하는데, (2)에 의해 원은 언제나 $1$개 이상이므로 있을 수 없습니다.
:::
