---
title: 잠재 게임
title_en: Potential Games
aliases: [퍼텐셜, 게임의 퍼텐셜, 개선 열, 잠재 게임의 순수 내시 균형, potential game, exact potential, improvement sequence, improvement path]
kind: theorem
field: game-theory
msc: ["91A10", "91A14"]
level: undergrad
summary: 한 사람이 전략을 바꿀 때 그 사람의 이득이 변하는 만큼 똑같이 변하는 함수 하나가 모든 사람에게 통하면 그 함수를 퍼텐셜, 그런 게임을 잠재 게임이라 한다. 유한한 잠재 게임에 순수 내시 균형이 있고 이득을 늘리는 쪽으로 한 사람씩 바꾸는 열이 끝난다는 것, 퍼텐셜이 상수를 더하는 것을 빼면 하나뿐이라는 것, 두 행렬로 적은 게임에 퍼텐셜이 있을 조건을 증명한다.
requires: [function, mathematical-induction, well-ordering-principle, finite-set, number-of-elements-is-unique, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, matrix, strategic-form-game, pure-nash-equilibrium]
proof: full
sources:
  - ref: bilo-rosenthal-potential
    loc: "2 Preliminaries 의 'Improving moves, potential function and pure Nash equilibria', p.5"
    checked: original
    note: "출처는 혼잡 게임에서만, 비용을 작게 하는 부호로 'exact potential function' 과 'improving move' 를 정의한다. 이 항목은 같은 식을 아무 전략형 게임의 이득에 대하여 쓴다. (2)와 (4)에 해당하는 것, 곧 개선이 정확히 퍼텐셜이 변하는 때이고 상태의 개수가 유한이므로 더 늘릴 수 없는(maximal) 개선의 열이 퍼텐셜의 국소 최소에서 끝난다는 것이 같은 쪽에 짧게 적혀 있다. 증명은 이 사이트가 썼다."
  - ref: knight-game-theory-course
    loc: "Chapter 18 - Connection between Optimal and Nash Flows, Content/Chapter_18_Connection_between_optimal_and_nash_flows.md:25–56"
    checked: original
    note: "출처의 'potential function' 은 연속인 흐름의 모형에서 적분으로 정한 함수이고 이 항목의 퍼텐셜과 정의가 다르다. 함수 하나의 최소를 찾아 내시 흐름을 얻는다는 점이 (1)과 닮았다."
  - ref: apt-simon-extensive-games
    loc: "2 Preliminaries on strategic games, p.5"
    checked: original
    note: "한 사람씩 이득이 늘게 바꾸어 가는 프로필의 열을 'improvement sequence', 더 늘릴 수 없는 것을 'improvement path' 라 하고, 모든 improvement path 가 유한한 성질을 'finite improvement property' 라 한다. 유한한 improvement path 의 마지막이 내시 균형이라는 말도 거기 있다. 반례 '개선 열이 늘 끝나지만 퍼텐셜이 없는 게임' 은 이 성질을 갖는 게임이다. 출처의 'weak potential' 은 내시 균형이 아닌 프로필마다, 바꾸는 사람의 이득과 함수의 값이 함께 커지는 바꾸기가 있다는 조건이고, 이 항목의 퍼텐셜과 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 하나를 그 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$이고, 사람 $i$의 전략의 집합은 $S_i$, 전략 프로필 전체의 집합은 $S$, 이득 함수는 $u_i : S \to \mathbb{R}$이다. 최적 대응과 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다. 유한 게임이라고 적은 곳이 아니면 전략의 집합은 무한집합이어도 된다.

**퍼텐셜.** 함수 $\Phi : S \to \mathbb{R}$가 이 게임의 **퍼텐셜**(potential)이라는 것은, 모든 $i \in I$, 모든 $a, b \in S_i$, 모든 $t \in S_{-i}$에서
$$
\begin{aligned}
&u_i(b, t) - u_i(a, t) \\
&\quad = \Phi(b, t) - \Phi(a, t)
\end{aligned}
$$
라는 것이다. 퍼텐셜이 있는 전략형 게임을 **잠재 게임**(potential game)이라 한다. 이 퍼텐셜은 벡터장의 퍼텐셜과 다른 말이다.

**개선 열.** $m \ge 0$이 정수일 때, 프로필 $s^{(0)}, s^{(1)}, \dots, s^{(m)}$이 길이 $m$인 **개선 열**(improvement sequence)이라는 것은, $0 \le k < m$인 모든 정수 $k$에 대하여
$$
\begin{aligned}
s^{(k+1)} &= (a, s^{(k)}_{-i}), \\
u_i(s^{(k)}) &< u_i(s^{(k+1)})
\end{aligned}
$$
인 $i \in I$와 $a \in S_i$가 있다는 것이다. 곧 한 번에 한 사람만 자기 이득이 커지게 전략을 바꾼다. 여기서 $s^{(k)}_{-i}$는 $(s^{(k)})_{-i}$이다. $u_i(s^{(m)}) < u_i(a, s^{(m)}_{-i})$인 $i \in I$와 $a \in S_i$가 있으면 이 개선 열을 **늘릴 수 있다**고 한다.

다음이 성립한다. (1)–(5)에서 $\Phi$는 이 게임의 퍼텐셜이다.

1. (최댓점) $s \in S$이고 모든 $s' \in S$에서 $\Phi(s') \le \Phi(s)$이면 $s$는 순수 내시 균형이다. 유한 잠재 게임에는 그런 $s$가 있고, 따라서 순수 내시 균형이 있다.
2. (한 자리만 바꾸기) $s \in S$가 순수 내시 균형인 것은 정확히 모든 $i \in I$와 $a \in S_i$에서 $\Phi(a, s_{-i}) \le \Phi(s)$일 때이다.
3. (개선 열과 퍼텐셜) $s^{(0)}, \dots, s^{(m)}$이 개선 열이면 $0 \le k < l \le m$인 모든 정수 $k$, $l$에서 $\Phi(s^{(k)}) < \Phi(s^{(l)})$이다. 따라서 $s^{(0)}, \dots, s^{(m)}$은 서로 다르다.
4. (개선 열은 끝난다) 게임이 유한 게임이라 하자.
   - (i) 개선 열의 길이는 많아야 $|S| - 1$이다.
   - (ii) 모든 개선 열은 뒤에 프로필을 $0$개 이상 더 이어, 늘릴 수 없는 개선 열로 만들 수 있다. 늘릴 수 없는 개선 열의 마지막 프로필은 순수 내시 균형이다.
5. (퍼텐셜은 상수를 빼면 하나뿐이다) 함수 $\Psi : S \to \mathbb{R}$가 퍼텐셜인 것은 정확히, 모든 $s \in S$에서 $\Psi(s) = \Phi(s) + c$인 실수 $c$가 있을 때이다.
6. (퍼텐셜과 나머지) 함수 $\Phi : S \to \mathbb{R}$가 퍼텐셜인 것은 정확히, $i \in I$마다 함수 $g_i : S_{-i} \to \mathbb{R}$가 있어 모든 $s \in S$에서 $u_i(s) = \Phi(s) + g_i(s_{-i})$일 때이다. 특히 모든 사람의 이득 함수가 같으면 그 함수가 퍼텐셜이고, $N = 1$이면 $u_1$이 퍼텐셜이다.
7. (두 행렬로 적은 게임) $m$, $n$이 자연수이고 $A$, $B$가 $m \times n$ [[matrix|행렬]], 그 성분이 $a_{j,k}$, $b_{j,k}$라 하자. 행렬 $A$, $B$로 적은 게임이 잠재 게임인 것은 정확히, 모든 $j, h \in \{1, \dots, m\}$과 $k, l \in \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   &(a_{h,k} - a_{j,k}) + (b_{h,l} - b_{h,k}) \\
   &{} + (a_{j,l} - a_{h,l}) + (b_{j,k} - b_{j,l}) = 0
   \end{aligned}
   $$
   일 때이다. 이때 $(j, k)$에서의 값이 $(a_{j,1} - a_{1,1}) + (b_{j,k} - b_{j,1})$인 함수가 퍼텐셜이다.
:::

:::english
One strategic form game is given in the notation of its entry. Thus the set of players is $I = \{1, \dots, N\}$, the strategy set of player $i$ is $S_i$, the set of all strategy profiles is $S$, and the payoff functions are $u_i : S \to \mathbb{R}$. Best responses and pure Nash equilibria are those of the entry on best responses and pure Nash equilibria. Unless the game is said to be finite, the strategy sets may be infinite.

**Potentials.** A function $\Phi : S \to \mathbb{R}$ is a **potential** of this game if, for all $i \in I$, all $a, b \in S_i$ and all $t \in S_{-i}$,
$$
\begin{aligned}
&u_i(b, t) - u_i(a, t) \\
&\quad = \Phi(b, t) - \Phi(a, t).
\end{aligned}
$$
A strategic form game that has a potential is called a **potential game**. This is a different notion from the potential of a vector field.

**Improvement sequences.** Let $m \ge 0$ be an integer. Profiles $s^{(0)}, s^{(1)}, \dots, s^{(m)}$ form an **improvement sequence** of length $m$ if, for every integer $k$ with $0 \le k < m$, there are $i \in I$ and $a \in S_i$ with
$$
\begin{aligned}
s^{(k+1)} &= (a, s^{(k)}_{-i}), \\
u_i(s^{(k)}) &< u_i(s^{(k+1)}).
\end{aligned}
$$
That is, at each step exactly one player changes strategy, and that player's payoff becomes larger. Here $s^{(k)}_{-i}$ means $(s^{(k)})_{-i}$. If there are $i \in I$ and $a \in S_i$ with $u_i(s^{(m)}) < u_i(a, s^{(m)}_{-i})$, the improvement sequence is said to be **extendable**.

The following hold. In (1)–(5), $\Phi$ is a potential of the game.

1. (Maximum points) If $s \in S$ and $\Phi(s') \le \Phi(s)$ for every $s' \in S$, then $s$ is a pure Nash equilibrium. A finite potential game has such an $s$, and hence has a pure Nash equilibrium.
2. (Changing one coordinate) A profile $s \in S$ is a pure Nash equilibrium if and only if $\Phi(a, s_{-i}) \le \Phi(s)$ for all $i \in I$ and $a \in S_i$.
3. (Improvement sequences and the potential) If $s^{(0)}, \dots, s^{(m)}$ is an improvement sequence, then $\Phi(s^{(k)}) < \Phi(s^{(l)})$ for all integers $k$, $l$ with $0 \le k < l \le m$. Hence $s^{(0)}, \dots, s^{(m)}$ are distinct.
4. (Improvement sequences end) Let the game be finite.
   - (i) The length of an improvement sequence is at most $|S| - 1$.
   - (ii) Every improvement sequence can be made into one that is not extendable by adding zero or more profiles at the end. The last profile of an improvement sequence that is not extendable is a pure Nash equilibrium.
5. (The potential is unique up to a constant) A function $\Psi : S \to \mathbb{R}$ is a potential if and only if there is a real number $c$ with $\Psi(s) = \Phi(s) + c$ for every $s \in S$.
6. (Potential and remainder) A function $\Phi : S \to \mathbb{R}$ is a potential if and only if for each $i \in I$ there is a function $g_i : S_{-i} \to \mathbb{R}$ with $u_i(s) = \Phi(s) + g_i(s_{-i})$ for every $s \in S$. In particular, if all players have the same payoff function, that function is a potential, and if $N = 1$ then $u_1$ is a potential.
7. (Games written with two matrices) Let $m$, $n$ be natural numbers and let $A$, $B$ be $m \times n$ matrices with entries $a_{j,k}$, $b_{j,k}$. The game written with the matrices $A$, $B$ is a potential game if and only if, for all $j, h \in \{1, \dots, m\}$ and $k, l \in \{1, \dots, n\}$,
   $$
   \begin{aligned}
   &(a_{h,k} - a_{j,k}) + (b_{h,l} - b_{h,k}) \\
   &{} + (a_{j,l} - a_{h,l}) + (b_{j,k} - b_{j,l}) = 0.
   \end{aligned}
   $$
   In this case the function whose value at $(j, k)$ is $(a_{j,1} - a_{1,1}) + (b_{j,k} - b_{j,1})$ is a potential.
:::

## 직관

사람마다 이득 함수가 따로 있으면, 한 사람이 자기 이득을 늘리려고 전략을 바꾼 것이 다른 사람의 사정을 어떻게 바꿀지 알기 어렵습니다. 저마다 한 번씩 바꾸다 보면 처음 프로필로 되돌아올 수도 있습니다. 잠재 게임에서는 모두가 같은 산을 오릅니다. 누가 바꾸든 그 사람의 이득이 $3$ 늘면 산의 높이 $\Phi$도 $3$ 늘어납니다. 그래서 되돌아올 수 없고, 프로필이 유한 개이면 언젠가 멈춥니다. 멈춘 자리가 순수 내시 균형입니다.

$\Phi$는 이득이 아닙니다. $\Phi$는 한 사람만 바꿀 때의 변화를 알려 줄 뿐이고, 두 프로필에서 한 사람의 이득을 바로 견주어 주지는 않습니다. (6)의 $g_i$가 그 차이입니다. 남이 전략을 바꾸면 $g_i(s_{-i})$가 달라지므로, $\Phi$가 커지는 동안 어떤 사람의 이득은 줄 수 있습니다.

(7)은 퍼텐셜이 있는지 손으로 확인하는 방법입니다. 표에서 네 칸을 잡고 사람 $1$, 사람 $2$, 사람 $1$, 사람 $2$가 차례로 바꾸어 제자리로 돌아온다고 합시다. 바꾼 사람의 이득의 변화를 네 번 더한 값은, 퍼텐셜이 있다면 산을 한 바퀴 돌아온 높이의 변화이므로 $0$입니다. (7)은 이 조건이 모든 네 칸에서 성립하면 퍼텐셜이 있다는 말이기도 합니다.

## 증명

:::idea
한 자리만 바꾸는 동안에는 $u_i$의 부등식을 $\Phi$의 부등식으로 바꾸어 읽을 수 있다. (5)는 한 프로필에서 다른 프로필로 한 자리씩 바꾸어 가며 보인다.
:::

:::hint
(4)의 (i)에는 번호 $k$를 $s^{(k)}$로 보내는 함수가 단사라는 것을 쓰십시오.
:::

:::hint
(5)에서 $D = \Psi - \Phi$는 한 자리를 바꾸어도 값이 같습니다. $s$와 $s'$ 사이에 처음 $k$ 자리는 $s'$의 것이고 나머지는 $s$의 것인 프로필을 두십시오.
:::

:::proof
전략형 게임의 (1)에 의해 $i \in I$, $s \in S$이면 $(s(i), s_{-i}) = s$이다. 퍼텐셜의 등식에서 $t = s_{-i}$, $b$의 자리에 $a \in S_i$, $a$의 자리에 $s(i)$를 넣으면
$$
\begin{aligned}
&u_i(a, s_{-i}) - u_i(s) \\
&\quad = \Phi(a, s_{-i}) - \Phi(s)
\end{aligned}
$$
를 얻는다. 아래에서 이것을 첫 등식이라 부른다.

**(2)의 증명.** 첫 등식에 의해 $u_i(a, s_{-i}) \le u_i(s)$인 것은 정확히 $\Phi(a, s_{-i}) \le \Phi(s)$일 때이다. 모든 $i$와 $a$에서 앞의 부등식이 성립하는 것이 $s$가 순수 내시 균형이라는 정의이다.

**(1)의 증명.** 첫 문장은 (2)에서 나온다. 유한 게임이면 전략형 게임의 (2)에 의해 $S$는 공집합이 아닌 유한집합이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $\Phi$의 값 전체의 집합도 그렇다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 이 집합에 최댓값이 있고, 그 값을 갖는 $s \in S$가 있다.

**(3)의 증명.** $0 \le k < m$이면 개선 열의 정의의 $i$와 $a$에 대하여, 첫 등식에 의해 $\Phi(s^{(k+1)}) - \Phi(s^{(k)}) = u_i(s^{(k+1)}) - u_i(s^{(k)}) > 0$이다. $k$를 정하고 $l$에 대한 [[mathematical-induction|귀납법]]을 쓰면 $k < l \le m$인 모든 $l$에서 $\Phi(s^{(k)}) < \Phi(s^{(l)})$이다. 값이 다르므로 $s^{(k)} \ne s^{(l)}$이다.

**(4)의 증명.** (i) (3)에 의해 $k$를 $s^{(k)}$로 보내는 함수 $\{k \in \mathbb{Z} : 0 \le k \le m\} \to S$는 단사이다. 왼쪽 집합의 원소는 $m + 1$개이므로 [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $m + 1 \le |S|$이다.

(ii) 개선 열 하나를 잡고, 그 뒤에 프로필을 $0$개 이상 이어 만든 개선 열의 길이 전체의 집합을 $L$이라 하자. 잡은 개선 열의 길이가 $L$에 들고, (i)에 의해 $L$은 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 (나)에 의해 $L$에는 최대 원소 $m$이 있고, 잡은 개선 열을 이은 길이 $m$인 개선 열 $s^{(0)}, \dots, s^{(m)}$이 있다. 이것을 늘릴 수 있다면 $u_i(s^{(m)}) < u_i(a, s^{(m)}_{-i})$인 $i$와 $a$가 있고, $s^{(m+1)} = (a, s^{(m)}_{-i})$을 이으면 길이가 $m + 1$인 개선 열이 되어 $m$이 최대라는 것과 어긋난다. 따라서 늘릴 수 없다.

둘째 문장은 최적 대응과 순수 내시 균형의 (1)의 (ii)에서 나온다. $s^{(m)}$이 순수 내시 균형이 아니면 $u_i(s^{(m)}) < u_i(a, s^{(m)}_{-i})$인 $i$와 $a$가 있어 늘릴 수 있기 때문이다.

**(5)의 증명.** 모든 $s$에서 $\Psi(s) = \Phi(s) + c$이면 $\Psi(b, t) - \Psi(a, t) = \Phi(b, t) - \Phi(a, t)$이므로 $\Psi$는 퍼텐셜이다.

거꾸로 $\Psi$가 퍼텐셜이라 하고 $s \in S$에서의 값이 $D(s) = \Psi(s) - \Phi(s)$인 함수를 생각하자. 모든 $i$, $a, b \in S_i$, $t \in S_{-i}$에서
$$
\begin{aligned}
&\Psi(b, t) - \Psi(a, t) \\
&\quad = u_i(b, t) - u_i(a, t) \\
&\quad = \Phi(b, t) - \Phi(a, t)
\end{aligned}
$$
이므로 $D(a, t) = D(b, t)$이다. $s, s' \in S$라 하자. $0 \le k \le N$인 정수 $k$마다 $i \le k$이면 $w_k(i) = s'(i)$, $k < i$이면 $w_k(i) = s(i)$인 프로필 $w_k \in S$를 생각하자. $w_0 = s$, $w_N = s'$이다. $1 \le k \le N$이면 $w_{k-1}$과 $w_k$는 $k$가 아닌 자리에서 값이 같으므로 $(w_k)_{-k} = (w_{k-1})_{-k}$이고, 따라서 $D(w_k) = D(w_{k-1})$이다. $k$에 대한 귀납법으로 $D(s') = D(w_N) = D(w_0) = D(s)$이다. $S \ne \emptyset$이므로 $D$의 값은 한 실수 $c$이다.

**(6)의 증명.** 그런 $g_i$가 있으면 전략형 게임의 (1)에서 $(b, t)_{-i} = (a, t)_{-i} = t$이므로 $u_i(b, t) - u_i(a, t) = \Phi(b, t) - \Phi(a, t)$이다. 거꾸로 $\Phi$가 퍼텐셜이면 모든 $a, b \in S_i$와 $t \in S_{-i}$에서 $u_i(a, t) - \Phi(a, t) = u_i(b, t) - \Phi(b, t)$이다. $S_i \ne \emptyset$이므로 이 값은 $t$마다 하나로 정해지고, 그것을 $g_i(t)$로 정하면 된다. $s = (s(i), s_{-i})$이므로 $u_i(s) = \Phi(s) + g_i(s_{-i})$이다.

모든 $u_i$가 같은 함수 $u$이면 $\Phi = u$에 대하여 $g_i$를 값이 $0$인 함수로 잡으면 된다. $N = 1$은 그 특별한 경우이다.

**(7)의 증명.** 퍼텐셜 $\Phi$가 있다고 하자. 사람 $1$의 등식과 사람 $2$의 등식에서
$$
\begin{aligned}
a_{h,k} - a_{j,k} &= \Phi(h, k) - \Phi(j, k), \\
b_{h,l} - b_{h,k} &= \Phi(h, l) - \Phi(h, k), \\
a_{j,l} - a_{h,l} &= \Phi(j, l) - \Phi(h, l), \\
b_{j,k} - b_{j,l} &= \Phi(j, k) - \Phi(j, l)
\end{aligned}
$$
이고, 네 식의 오른쪽을 더하면 $0$이다.

거꾸로 조건이 성립한다고 하고 $\Phi(j, k) = (a_{j,1} - a_{1,1}) + (b_{j,k} - b_{j,1})$로 두자. 사람 $2$에 대해서는 $\Phi(j, l) - \Phi(j, k) = b_{j,l} - b_{j,k}$가 바로 나온다. 사람 $1$에 대해서는
$$
\begin{aligned}
&\Phi(h, k) - \Phi(j, k) \\
&\quad = (a_{h,1} - a_{j,1}) + (b_{h,k} - b_{h,1}) \\
&\qquad {} + (b_{j,1} - b_{j,k})
\end{aligned}
$$
이다. 조건에서 $k$의 자리에 $1$, $l$의 자리에 $k$를 넣으면 이 오른쪽에 $a_{j,k} - a_{h,k}$를 더한 것이 $0$이다. 따라서 $\Phi(h, k) - \Phi(j, k) = a_{h,k} - a_{j,k}$이고 $\Phi$는 퍼텐셜이다.
:::

## 예시와 반례

:::example[퍼텐셜이 커지는 동안 다른 사람의 이득이 주는 게임]
$$
\begin{aligned}
A &= \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}, \\
B &= \begin{pmatrix} 5 & 7 \\ 0 & 2 \end{pmatrix}
\end{aligned}
$$
로 적은 게임을 봅시다. (7)의 식은 $j = 1$, $h = 2$, $k = 1$, $l = 2$일 때 $(4 - 3) + (2 - 0) + (1 - 2) + (5 - 7) = 0$입니다. $j = h$이거나 $k = l$이면 식은 늘 $0$이고, $j$와 $h$ 또는 $k$와 $l$을 바꾸면 부호만 바뀌므로 이것으로 충분합니다. (7)의 퍼텐셜은 $\Phi(1, 1) = 0$, $\Phi(1, 2) = 2$, $\Phi(2, 1) = 1$, $\Phi(2, 2) = 3$입니다.

$(1, 1), (2, 1), (2, 2)$는 개선 열입니다. 사람 $1$의 이득이 $3$에서 $4$로, 다음에는 사람 $2$의 이득이 $0$에서 $2$로 늡니다. $\Phi$는 $0, 1, 3$으로 커지지만, 첫 걸음에서 사람 $2$의 이득은 $5$에서 $0$으로 줄고 둘째 걸음에서 사람 $1$의 이득은 $4$에서 $2$로 줄었습니다. 마지막 $(2, 2)$는 $\Phi$가 가장 큰 프로필이고 순수 내시 균형입니다.
:::

:::counterexample[퍼텐셜의 최댓점이 아닌 순수 내시 균형]
(1)의 첫 문장의 역은 성립하지 않습니다. $A = B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$로 적은 게임에서는 (6)에 의해 $\Phi(j, k) = a_{j,k}$가 퍼텐셜입니다. $(1, 1)$에서 한 사람만 바꾸면 이득이 $1$에서 $0$으로 줄므로 $(1, 1)$은 순수 내시 균형입니다. 그러나 $\Phi(1, 1) = 1 < 2 = \Phi(2, 2)$입니다.
:::

:::counterexample[개선 열이 늘 끝나지만 퍼텐셜이 없는 게임]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$로 적은 게임에서 (7)의 식은 $j = 1$, $h = 2$, $k = 1$, $l = 2$일 때 $(0 - 1) + (2 - 0) + (0 - 1) + (1 - 0) = 1$이므로 퍼텐셜이 없습니다. 그런데 $(1, 1)$과 $(2, 2)$는 순수 내시 균형이고, 나머지 두 프로필에서는 누가 바꾸든 이 둘 가운데 하나로 갑니다. 그래서 개선 열의 길이는 많아야 $1$입니다. (4)의 결론이 성립한다고 해서 잠재 게임인 것은 아닙니다.
:::

:::counterexample[퍼텐셜이 있지만 순수 내시 균형이 없는 무한한 게임]
$N = 1$이고 $S_1$이 자연수 전체의 집합이며 $s(1) = n$일 때 $u_1(s) = 1 - \frac{1}{n}$이라 합시다. (6)에 의해 $u_1$이 퍼텐셜입니다. 전략 $n$을 $n + 1$로 바꾸면 이득이 늘므로 순수 내시 균형이 없고, $1, 2, \dots, m + 1$을 차례로 고르는 것이 길이 $m$인 개선 열이므로 개선 열의 길이에 상한이 없습니다. 이 게임에서 퍼텐셜의 값은 모두 $1$보다 작습니다. (1)과 (4)에서 $S$가 유한하다는 것을, 퍼텐셜이 위로 유계라는 것으로 바꿀 수는 없습니다.
:::

## 확인 질문

:::check[두 사람 영합 게임이 잠재 게임이면 이득 함수는 어떤 꼴입니까?]
$B = -A$를 (7)의 식에 넣으면
$$
\begin{aligned}
&2(a_{h,k} - a_{j,k}) + 2(a_{j,l} - a_{h,l}) = 0
\end{aligned}
$$
입니다. 곧 $a_{h,k} - a_{j,k} = a_{h,l} - a_{j,l}$이 모든 $k$, $l$에서 성립하므로, 두 행의 차는 열에 따라 달라지지 않습니다. $j = 1$, $l = 1$로 두면 $a_{h,k} = (a_{h,1} - a_{1,1}) + a_{1,k}$입니다. 이득은 행에만 달린 수와 열에만 달린 수의 합입니다.
:::

:::check[잠재 게임에서 한 사람 $i$의 이득 함수에 $g(s_{-i})$ 꼴의 함수를 더하면 퍼텐셜은 어떻게 됩니까?]
그대로입니다. $u_i$에 $s_{-i}$에만 달린 함수를 더해도 $u_i(b, t) - u_i(a, t)$는 변하지 않으므로 같은 $\Phi$가 퍼텐셜입니다. 최적 대응과 순수 내시 균형의 (4)에서 $\lambda_i = 1$인 경우입니다. $\lambda_i$를 다른 양수로 곱하면 등식이 깨질 수 있습니다.
:::
