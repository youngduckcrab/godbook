---
title: 협조 게임과 코어
title_en: Coalitional Games and the Core
aliases: [협조 게임, 특성함수, 특성함수 게임, 협조 게임의 코어, 코어, 초가법, 초가법 게임, coalitional game, cooperative game, characteristic function game, core, superadditive game]
kind: definition
field: game-theory
msc: ["91A12"]
level: undergrad
summary: 사람들의 모임마다 실수를 하나씩 정한 협조 게임과, 전체가 얻은 것을 나누면서 어느 모임에도 그 모임의 몫 이상을 주는 벡터 전체인 코어를 정의한다. 코어가 콤팩트 볼록 다면체임을 보이고, 눈금을 바꿀 때 코어가 어떻게 옮겨지는지, 초가법인데도 코어가 빈 게임, 사람이 하나나 둘일 때의 코어를 다룬다.
requires: [set, subset, power-set, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, real-function-space, sum-over-a-finite-set, order-properties-of-reals, standard-inner-product, euclidean-metric-on-rn, polyhedron, convex-set, heine-borel-in-rn, compact-space, strategic-form-game]
sources:
  - ref: mermoud-set-functions
    loc: "1.1절, p.9–11, Definition 1.1.1, p.10, Definition 1.1.3, p.12; 1.3절, p.18"
    checked: original
    note: "게임을 유한집합 N 과 공집합에서 0 인 함수 v 의 순서쌍으로 정의하고, 공집합이 아닌 부분집합을 coalition 이라 한다(p.9). 이 항목은 공집합도 모임이라 부른다. 합이 v(N) 인 벡터를 preimputation, 모든 모임에서 합이 값 이상인 벡터를 upper vector 라 하고 core 를 두 집합의 교집합으로 정의한다(p.10). 이 항목의 코어와 같은 집합이다. 코어가 'a bounded convex polyhedral set, i.e. a polytope' 라고 적는다(p.10). p.10–11 의 세 사람 게임 둘은 두 사람인 모임의 값이 모두 8 이고 전체의 값이 10 이며 코어가 비어 있다. 한 사람의 값이 0 인 둘째 게임은 두 사람인 모임의 세 부등식을 더해 코어가 비었음을 보이고(p.11), (4)와 예시 '두 사람씩의 값이 5, 4, 3인 게임' 도 세 부등식을 함께 본다. 한 사람의 값이 5 인 첫째 게임은 그 사람과 나머지 두 사람의 부등식으로 보인다. (6)의 뒤 조건은 p.12 의 domination 의 두 조건과 닮았으나, 출처의 y 는 합이 v(N) 이고 y(S) 가 v(S) 이하이면 된다."
  - ref: knight-game-theory-course
    loc: "Chapter 16 - Cooperative games, Definition of a characteristic function game, Content/Chapter_16_Cooperative_games.md:29–35, Definition of a superadditive game, 같은 파일:95–101"
    checked: original
    note: "'characteristic function game' 을 사람의 수 N 과 모임에 이득을 대응시키는 함수의 순서쌍으로 정의한다. 공집합에서 값이 0 이라는 조건은 적지 않는다. 서로소인 두 모임에 대한 superadditive 의 정의가 (3)의 앞의 정의와 같다."
  - ref: knight-game-theory-class-site
    loc: "Cooperative Games, Question 3, src/topics/cooperative-games.md:70–75; src/solutions/cooperative-games.md:133–145"
    checked: original
    note: "원소가 2개 이상인 모임의 값이 1, 나머지가 0 인 세 사람 게임이 (4)의 게임이다. 출처는 코어를 말하지 않고 섀플리 값을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수이고 $I = \{1, \dots, N\}$이다. $I$의 원소를 **사람**이라 하고, $I$의 [[subset|부분집합]]을 **모임**(coalition)이라 한다. $\emptyset$과 $I$도 모임이다. 모임 전체의 집합은 [[power-set|멱집합]] $\mathscr{P}(I)$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 모임은 모두 유한집합이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(I)$는 원소가 $2^N$개인 유한집합이다. 합 $\sum_{i \in T}$는 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**협조 게임.** 함수 $w : \mathscr{P}(I) \to \mathbb{R}$로서 $w(\emptyset) = 0$인 것을 $I$ 위의 **협조 게임**(coalitional game)이라 하고, 그 **특성함수**(characteristic function)라고도 한다. $w(T)$를 모임 $T$의 **값**이라 한다. $w(T)$는 음수여도 된다. 이 특성함수는 집합의 원소이면 $1$, 아니면 $0$인 함수를 가리키는 특성함수와 다른 말이다.

**모임이 받는 합.** $x \in \mathbb{R}^N$의 $i$에서의 값을 $x_i$로 쓰고, 모임 $T$에 대하여
$$
x(T) = \sum_{i \in T} x_i
$$
로 쓴다. $x(\emptyset) = 0$이고 $x(\{i\}) = x_i$이다. 이 단원에서 $x(T)$는 함수 $x$의 상이 아니라 이 합이다.

**코어.** $w$가 $I$ 위의 협조 게임일 때
$$
\begin{aligned}
&\operatorname{Core}(w) = \{x \in \mathbb{R}^N : x(I) = w(I), \\
&\quad \text{모든 } T \subseteq I\text{에서 } x(T) \ge w(T)\}
\end{aligned}
$$
를 $w$의 **코어**(core)라 한다. 코어는 $\mathbb{R}^N$의 부분집합이고, 공집합일 수 있다.

$\mathbb{R}^N$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 다음이 성립한다. 아래에서 $w$는 $I$ 위의 협조 게임이다.

1. (코어의 모양)
   - (i) $x \in \operatorname{Core}(w)$이면 모든 $i \in I$에서
     $$
     \begin{gathered}
     w(\{i\}) \le x_i, \\
     x_i \le w(I) - w(I - \{i\})
     \end{gathered}
     $$
     이다.
   - (ii) $\operatorname{Core}(w)$는 $\mathbb{R}^N$의 [[polyhedron|다면체]]이고, [[convex-set|볼록집합]]이며, [[compact-space|콤팩트]] 부분집합이다.
2. (눈금 바꾸기와 옮기기) $\lambda > 0$이 실수이고 $c \in \mathbb{R}^N$이라 하자. 모든 $T \subseteq I$에서 $w'(T) = \lambda w(T) + c(T)$로 정한 $w'$은 $I$ 위의 협조 게임이고, $x \in \mathbb{R}^N$에 대하여 $x \in \operatorname{Core}(w)$인 것은 정확히 $\lambda x + c \in \operatorname{Core}(w')$일 때이다. 따라서
   $$
   \begin{aligned}
   &\operatorname{Core}(w') \\
   &\quad = \{\lambda x + c : x \in \operatorname{Core}(w)\}
   \end{aligned}
   $$
   이다.
3. (초가법) $w$가 **초가법**(superadditive)인 것은 정확히 $T \cap T' = \emptyset$인 모든 모임 $T$, $T'$에서
   $$
   w(T) + w(T') \le w(T \cup T')
   $$
   일 때이다. (2)의 $w'$이 초가법인 것은 정확히 $w$가 초가법일 때이다.
4. (세 사람 다수결) $N = 3$이고, $|T| \ge 2$이면 $w(T) = 1$, $|T| \le 1$이면 $w(T) = 0$이라 하자. $w$는 초가법인 협조 게임이고 $\operatorname{Core}(w) = \emptyset$이다.
5. (사람이 하나나 둘)
   - (i) $N = 1$이면 $w$는 초가법이고, $\operatorname{Core}(w)$의 원소는 $x_1 = w(\{1\})$인 $x \in \mathbb{R}^1$ 하나뿐이다.
   - (ii) $N = 2$이면 $x \in \mathbb{R}^2$가 $\operatorname{Core}(w)$의 원소인 것은 정확히 $w(\{1\}) \le x_1 \le w(I) - w(\{2\})$이고 $x_2 = w(I) - x_1$일 때이다. 다음 세 조건은 서로 같은 말이다. $\operatorname{Core}(w) \ne \emptyset$이다. $w(\{1\}) + w(\{2\}) \le w(I)$이다. $w$는 초가법이다.
6. (코어 밖의 벡터) $x \in \mathbb{R}^N$이 $x(I) = w(I)$를 만족한다고 하자. $x \notin \operatorname{Core}(w)$인 것은 정확히, 공집합이 아닌 모임 $T$와 $y \in \mathbb{R}^N$으로서 $y(T) = w(T)$이고 모든 $i \in T$에서 $x_i < y_i$인 것이 있을 때이다.
:::

:::english
Let $N$ be a natural number and $I = \{1, \dots, N\}$. The elements of $I$ are called **players** and the subsets of $I$ are called **coalitions**. Both $\emptyset$ and $I$ are coalitions. The set of all coalitions is the power set $\mathscr{P}(I)$. Every coalition is a finite set, and $\mathscr{P}(I)$ is a finite set with $2^N$ elements. The sum $\sum_{i \in T}$ is the sum over a finite set.

**Coalitional games.** A function $w : \mathscr{P}(I) \to \mathbb{R}$ with $w(\emptyset) = 0$ is called a **coalitional game** on $I$, and also its **characteristic function**. The number $w(T)$ is called the **worth** of the coalition $T$. It may be negative. This use of "characteristic function" differs from the function that is $1$ on a set and $0$ off it.

**The total received by a coalition.** We write $x_i$ for the value of $x \in \mathbb{R}^N$ at $i$, and for a coalition $T$ we write
$$
x(T) = \sum_{i \in T} x_i .
$$
Then $x(\emptyset) = 0$ and $x(\{i\}) = x_i$. In this unit $x(T)$ is this sum, not an image under the function $x$.

**The core.** For a coalitional game $w$ on $I$, the set
$$
\begin{aligned}
&\operatorname{Core}(w) = \{x \in \mathbb{R}^N : x(I) = w(I), \\
&\quad x(T) \ge w(T) \text{ for every } T \subseteq I\}
\end{aligned}
$$
is called the **core** of $w$. The core is a subset of $\mathbb{R}^N$ and may be empty.

We give $\mathbb{R}^N$ the Euclidean metric and its metric topology. The following hold, where $w$ is a coalitional game on $I$.

1. (Shape of the core)
   - (i) If $x \in \operatorname{Core}(w)$, then for every $i \in I$
     $$
     \begin{gathered}
     w(\{i\}) \le x_i, \\
     x_i \le w(I) - w(I - \{i\}).
     \end{gathered}
     $$
   - (ii) $\operatorname{Core}(w)$ is a polyhedron in $\mathbb{R}^N$, a convex set, and a compact subset.
2. (Change of scale and translation) Let $\lambda > 0$ be a real number and $c \in \mathbb{R}^N$. The function $w'$ given by $w'(T) = \lambda w(T) + c(T)$ for every $T \subseteq I$ is a coalitional game on $I$, and for $x \in \mathbb{R}^N$ we have $x \in \operatorname{Core}(w)$ exactly when $\lambda x + c \in \operatorname{Core}(w')$. Hence
   $$
   \begin{aligned}
   &\operatorname{Core}(w') \\
   &\quad = \{\lambda x + c : x \in \operatorname{Core}(w)\}.
   \end{aligned}
   $$
3. (Superadditivity) $w$ is **superadditive** exactly when
   $$
   w(T) + w(T') \le w(T \cup T')
   $$
   for all coalitions $T$, $T'$ with $T \cap T' = \emptyset$. The game $w'$ of (2) is superadditive exactly when $w$ is superadditive.
4. (Majority among three) Let $N = 3$, and let $w(T) = 1$ if $|T| \ge 2$ and $w(T) = 0$ if $|T| \le 1$. Then $w$ is a superadditive coalitional game and $\operatorname{Core}(w) = \emptyset$.
5. (One or two players)
   - (i) If $N = 1$, then $w$ is superadditive, and the only element of $\operatorname{Core}(w)$ is the $x \in \mathbb{R}^1$ with $x_1 = w(\{1\})$.
   - (ii) If $N = 2$, then $x \in \mathbb{R}^2$ is an element of $\operatorname{Core}(w)$ exactly when $w(\{1\}) \le x_1 \le w(I) - w(\{2\})$ and $x_2 = w(I) - x_1$. The following three conditions are equivalent. $\operatorname{Core}(w) \ne \emptyset$. $w(\{1\}) + w(\{2\}) \le w(I)$. $w$ is superadditive.
6. (Vectors outside the core) Let $x \in \mathbb{R}^N$ satisfy $x(I) = w(I)$. Then $x \notin \operatorname{Core}(w)$ exactly when there are a nonempty coalition $T$ and $y \in \mathbb{R}^N$ such that $y(T) = w(T)$ and $x_i < y_i$ for every $i \in T$.
:::

## 직관

[[strategic-form-game|전략형 게임]]은 사람마다 고를 수 있는 것과 이득을 주었습니다. 협조 게임이 주는 것은 다릅니다. 무엇을 고르는지는 말하지 않고, 모임 $T$마다 "$T$의 사람들끼리만 모이면 합쳐서 얼마를 얻는가"라고 읽을 수 있는 수 $w(T)$ 하나만 줍니다. 물음은 전체가 얻은 $w(I)$를 어떻게 나눌 것인가입니다. $x_i$가 사람 $i$의 몫입니다.

코어의 조건은 부등식입니다. 어떤 모임 $T$가 받는 합 $x(T)$가 $w(T)$보다 작으면, $T$의 사람들은 따로 모여 $w(T)$를 얻은 뒤 저마다 $x_i$보다 많이 갖도록 나눌 수 있습니다. (6)이 이것을 정확히 적은 것입니다. 코어는 어느 모임에도 그런 길이 없는 분배 전체입니다. 사람이 정말로 떨어져 나가는지, 어떤 분배가 좋은지를 말하는 것은 아닙니다.

(1)의 (i)의 위쪽 어림은 나머지 사람들의 모임에서 나옵니다. $I - \{i\}$가 $w(I - \{i\})$ 이상을 받아야 하므로 $i$의 몫은 나머지 값을 넘을 수 없습니다. 이렇게 성분마다 위아래가 막히므로 코어는 유계입니다.

초가법은 서로소인 두 모임이 합치면 값이 줄지 않는다는 조건입니다. 그러면 전체가 모이는 것이 나쁘지 않아 보이지만, 코어가 있다는 뜻은 아닙니다. (4)의 게임에서는 어느 두 사람이 모여도 $1$을 얻으므로 어느 두 사람의 몫도 $1$ 이상이어야 합니다. 세 쌍을 모두 채우려면 사람마다 두 번씩 세어 $2x(I) \ge 3$이 필요한데 나눌 것은 $1$뿐입니다.

## 증명

$T$가 모임이고 $x, y \in \mathbb{R}^N$, $\lambda$가 실수이면, 유한집합 위의 합의 (4)의 (i)에 의해 $(\lambda x + y)(T) = \lambda x(T) + y(T)$이고, (5)의 (i)에 의해 $T \cap T' = \emptyset$이면 $x(T \cup T') = x(T) + x(T')$이다.

**(1)의 증명.** (i) 첫 부등식은 $T = \{i\}$일 때의 조건이다. $T = I - \{i\}$일 때의 조건과 $x(I) = x_i + x(I - \{i\})$에 의해 $x_i = w(I) - x(I - \{i\}) \le w(I) - w(I - \{i\})$이다.

(ii) 모임 $T$마다 $d_T \in \mathbb{R}^N$을 $i \in T$에서 값이 $1$이고 $i \in I - T$에서 값이 $0$인 원소라 하자. [[standard-inner-product|표준내적]]의 정의와 유한집합 위의 합의 (2)의 (ii), (5)의 (ii)에 의해 모든 $x \in \mathbb{R}^N$에서 $\langle d_T, x \rangle = x(T)$이다. 따라서 $x(T) \ge w(T)$는 $\langle -d_T, x \rangle \le -w(T)$라는 말이고, 그런 $x$ 전체를 $P_T$라 하면 다면체의 (2)의 (i)에 의해 $P_T$는 행이 $-d_T$ 하나뿐인 행렬로 쓴 다면체이다. $x(I) \le w(I)$인 $x$ 전체 $P'$도 같은 까닭으로 다면체이다. $T = I$의 조건과 $x(I) \le w(I)$를 함께 적은 것이 $x(I) = w(I)$이므로, $\operatorname{Core}(w)$는 $P'$과 $2^N$개의 $P_T$의 교집합이고, 다면체의 (4)의 (i)에 의해 다면체이다. 다면체의 (5)에 의해 볼록집합이고 닫힌집합이다. (i)에 의해
$$
\begin{aligned}
r = 1 + \sum_{i \in I} \bigl(&|w(\{i\})| \\
&+ |w(I) - w(I - \{i\})|\bigr)
\end{aligned}
$$
로 두면 모든 $x \in \operatorname{Core}(w)$와 $i$에서 $|x_i| \le r$이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 유계이고 (3)에 의해 콤팩트이다. 공집합이어도 이 논법은 그대로이다.

**(2)의 증명.** $w'(\emptyset) = \lambda \cdot 0 + 0 = 0$이다. $x' = \lambda x + c$라 하면 $x'(T) - w'(T) = \lambda(x(T) - w(T))$이다. $\lambda > 0$이므로 $x'(T) \ge w'(T)$인 것은 정확히 $x(T) \ge w(T)$일 때이고, $x'(I) = w'(I)$인 것은 정확히 $x(I) = w(I)$일 때이다. $\mathbb{R}^N$의 모든 원소 $z$는 $x = \lambda^{-1}(z - c)$로 두면 $\lambda x + c$ 꼴이므로 마지막 등식이 나온다.

**(3)의 증명.** $T \cap T' = \emptyset$이면 $c(T \cup T') = c(T) + c(T')$이므로
$$
\begin{aligned}
&w'(T \cup T') - w'(T) - w'(T') \\
&\quad = \lambda\bigl(w(T \cup T') - w(T) - w(T')\bigr)
\end{aligned}
$$
이다. $\lambda > 0$이므로 두 쪽은 함께 $0$ 이상이다.

**(4)의 증명.** $w(\emptyset) = 0$이다. $T \cap T' = \emptyset$이면 $|T| + |T'| \le 3$이므로 $T$와 $T'$ 가운데 적어도 하나는 원소가 $1$개 이하이고 값이 $0$이다. 나머지 하나를 $R$라 하면 $R \subseteq T \cup T'$이므로 $w(R) \le w(T \cup T')$이다. 따라서 $w$는 초가법이다. $x \in \operatorname{Core}(w)$라면
$$
\begin{aligned}
3 &\le x(\{1, 2\}) + x(\{1, 3\}) + x(\{2, 3\}) \\
&= 2x(I) = 2
\end{aligned}
$$
가 되어 모순이다.

**(5)의 증명.** 두 모임 가운데 하나가 $\emptyset$이면 초가법의 부등식은 등식이다. (i) $N = 1$이면 서로소인 두 모임 가운데 하나는 $\emptyset$이므로 $w$는 초가법이다. 모임은 $\emptyset$과 $I = \{1\}$뿐이므로 코어의 조건은 $x_1 = w(\{1\})$이다.

(ii) $x \in \operatorname{Core}(w)$인 것은 $x_1 + x_2 = w(I)$, $x_1 \ge w(\{1\})$, $x_2 \ge w(\{2\})$라는 말이다. $x_2 = w(I) - x_1$이면 $x_2 \ge w(\{2\})$는 $x_1 \le w(I) - w(\{2\})$와 같은 말이므로 첫 문장이 나온다. 그런 $x_1$이 있는 것은 정확히 $w(\{1\}) \le w(I) - w(\{2\})$일 때이다. 또 서로소이고 둘 다 공집합이 아닌 두 모임은 $\{1\}$과 $\{2\}$뿐이므로 이 부등식은 $w$가 초가법이라는 말과 같다.

**(6)의 증명.** $x \notin \operatorname{Core}(w)$이면 $x(I) = w(I)$이므로 $x(T) < w(T)$인 모임 $T$가 있다. $x(\emptyset) = w(\emptyset)$이므로 $T \ne \emptyset$이다. $y_i = x_i + |T|^{-1}(w(T) - x(T))$로 $y \in \mathbb{R}^N$을 정하면 모든 $i \in T$에서 $x_i < y_i$이고, 유한집합 위의 합의 (4)의 (iv)에 의해 $y(T) = x(T) + (w(T) - x(T)) = w(T)$이다.

거꾸로 그런 $T$와 $y$가 있다고 하자. $j \in T$를 하나 잡으면 $i \in T$에서 $y_i - x_i$는 모두 양수이므로, 유한집합 위의 합의 (1)의 (iii)과 (5)의 (iii)에 의해
$$
\begin{aligned}
w(T) - x(T) &= \sum_{i \in T} (y_i - x_i) \\
&\ge y_j - x_j > 0
\end{aligned}
$$
이다. 따라서 $x(T) < w(T)$이고 $x \notin \operatorname{Core}(w)$이다.

## 예시와 반례

:::example[두 사람씩의 값이 5, 4, 3인 게임]
$N = 3$이고 $w(\{1, 2\}) = 5$, $w(\{1, 3\}) = 4$, $w(\{2, 3\}) = 3$, $w(I) = 6$이며 한 사람의 값은 모두 $0$이라 합시다. (1)의 (i)에 의해 코어의 원소는 $x_1 \le 6 - 3 = 3$, $x_2 \le 6 - 4 = 2$, $x_3 \le 6 - 5 = 1$을 만족합니다. 세 상계의 합이 바로 $6 = x(I)$이므로 셋 모두 등호이어야 하고, $x = (3, 2, 1)$입니다. 이 벡터는 모든 조건을 만족하므로 $\operatorname{Core}(w) = \{(3, 2, 1)\}$입니다. $w(\{2, 3\})$만 $4$로 바꾸면 상계의 합이 $2 + 2 + 1 = 5 < 6$이 되어 코어가 비고, $w(I)$만 $7$로 바꾸면 상계가 $4$, $3$, $2$가 되어 코어의 원소가 여럿입니다. 예를 들어 $(4, 2, 1)$과 $(3, 3, 1)$이 듭니다.
:::

:::example[모든 값이 0인 게임]
모든 모임에서 $w(T) = 0$이면 코어의 원소는 모든 $x_i \ge 0$이고 합이 $0$이므로 $\operatorname{Core}(w) = \{(0, \dots, 0)\}$입니다. (2)를 $\lambda = 1$로 쓰면, $c \in \mathbb{R}^N$이고 모든 모임의 값이 $c(T)$인 협조 게임의 코어는 $\{c\}$입니다. $c$에 음수가 있어도 그렇습니다.
:::

:::counterexample[코어가 있으나 초가법이 아닌 게임]
$N = 3$, $w(\{1\}) = w(\{2\}) = 1$, $w(I) = 5$이고 다른 모임의 값은 $0$이라 합시다. $w(\{1\}) + w(\{2\}) = 2$이고 $w(\{1, 2\}) = 0$이므로 $w$는 초가법이 아닙니다. 그런데 $x = (2, 2, 1)$은 합이 $5$이고 모든 모임에서 $x(T) \ge w(T)$이므로 코어에 듭니다. 사람이 셋 이상이면 (5)의 (ii)의 세 조건은 같은 말이 아닙니다.
:::

:::counterexample[공집합인 모임을 허락하면 깨지는 판정]
(6)에서 $T \ne \emptyset$을 빼면 "정확히"가 깨집니다. $T = \emptyset$이면 $y(\emptyset) = 0 = w(\emptyset)$이고 $i \in \emptyset$인 $i$가 없으므로, 아무 $y$나 두 조건을 만족합니다. $x$가 코어에 들어도 그렇습니다.
:::

## 확인 질문

:::check[$\operatorname{Core}(w) \ne \emptyset$이면 서로소인 두 모임 $T$, $T'$에서 $w(T) + w(T') \le w(I)$입니까? $I - (T \cup T')$에 사람이 남아 있을 때도 그렇습니까?]
$T \cup T' = I$이면 그렇습니다. $x$를 코어의 원소라 하면 $w(T) + w(T') \le x(T) + x(T') = x(I) = w(I)$입니다. 사람이 남아 있으면 $w(T) + w(T') + w(I - (T \cup T')) \le w(I)$만 나옵니다. 남은 모임의 값이 음수이면 원래의 부등식은 깨질 수 있습니다. $N = 3$, $c = (1, 1, -1)$로 정한 $w(T) = c(T)$에서는 코어가 $\{c\}$인데 $w(\{1\}) + w(\{2\}) = 2 > 1 = w(I)$입니다.
:::

:::check[(2)에서 $\lambda = 0$이나 $\lambda < 0$이면 어떻게 됩니까?]
$\lambda = 0$이면 $w'(T) = c(T)$이므로 $\operatorname{Core}(w') = \{c\}$입니다. $\operatorname{Core}(w)$가 비어 있으면 오른쪽 집합은 공집합이라 등식이 깨집니다. $\lambda < 0$이면 부등식의 방향이 뒤집힙니다. $N = 2$, $w(\{1\}) = w(\{2\}) = 0$, $w(I) = 1$이면 코어가 비어 있지 않지만, $\lambda = -1$, $c = 0$으로 만든 $w'$은 $0 + 0 > -1$이므로 코어가 비었습니다.
:::
