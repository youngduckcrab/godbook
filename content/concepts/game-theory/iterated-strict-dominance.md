---
title: 강하게 지배되는 전략의 되풀이 제거
title_en: Iterated Elimination of Strictly Dominated Strategies
aliases: [되풀이 제거, 제거 과정, 끝 목록, 전략 목록, 지배되는 전략의 제거, 약하게 지배되는 전략의 제거, iterated elimination of strictly dominated strategies, iterated strict dominance, IESDS, IDSDS, order independence]
kind: theorem
field: game-theory
msc: ["91A10"]
level: undergrad
summary: 유한 게임에서 강하게 지배되는 전략을 지우고, 남은 게임에서 다시 강하게 지배되는 전략을 지우는 과정을 다룬다. 전략이 모두 없어지지 않고, 유한 번 만에 끝나고, 순수 내시 균형이 그대로 남으며, 어떤 차례로 지우든 끝에 남는 전략이 같다는 것을 증명한다. 약하게 지배되는 전략을 지울 때는 차례에 따라 끝이 달라지고 순수 내시 균형을 잃을 수 있다.
requires: [subset, function, mathematical-induction, well-ordering-principle, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, sum-over-a-finite-set, partial-order, matrix, strategic-form-game, pure-nash-equilibrium, dominated-strategy]
proof: full
sources:
  - ref: apt-strategic-games
    loc: "3.1 Elimination of strictly dominated strategies, p.4–7: 정의 p.5–6, Theorem 3.2, p.6, Theorem 3.4, Example 3.5, p.7; 3.2 Elimination of weakly dominated strategies, Theorem 3.6, p.8, Example 3.8, p.9"
    checked: original
    note: "제거 한 번은 p.5 의 restriction 사이의 관계이고, 끝 목록은 p.6 의 'outcome of IESDS' 이다. 출처의 관계는 빈 전략 집합도 허락한다. (4)와 (6)의 (i)이 Theorem 3.2 이고 출처는 증명을 Exercise 1 로 남긴다. (5)가 Theorem 3.4 이고 출처는 증명 대신 Gilboa 등과 Stegeman 의 1990년 문헌을 든다. (7)의 (i)은 Theorem 3.6 의 (i)이고 증명은 Exercise 2 로 남아 있다. 이 항목의 증명은 이 사이트가 썼다. 약한 지배로 지울 때 내시 균형을 잃는 예가 p.8 에, 차례에 따라 끝이 달라지는 예가 p.9 에 있다. (7)의 (ii)의 게임은 두 사람 모두 전략 1 이 전략 2 를 약하게 지배하는 2 × 2 게임이라는 점에서 p.4 의 표와 같은 꼴이고 수가 다르다. 반례 '한 구간을 전략의 집합으로 할 때' 는 Example 3.5 와 같은 현상을 한 사람 게임으로 보인다. 예시 '전략을 하나씩 네 번 지우는 과정' 은 p.5 의 3 × 3 게임의 제거와 같은 종류이다. 반례 '지울 전략이 없는데 순수 내시 균형이 하나인 게임' 의 행렬은 p.8 의 게임처럼 순수 내시 균형이 없는 2 × 2 게임에 전략을 하나씩 더한 꼴이다."
  - ref: bonanno-game-theory
    loc: "1.5절, 1.5.1 IDSDS, p.28–29, Remark 1.5, p.29; 1.5.1 IDWDS, p.30–31, Definition 1.8, p.31; 1.6절, p.34; Exercise 1.10, p.47, Exercise 1.11, 1.13, p.48"
    checked: original
    note: "출처는 단계마다 강하게 지배되는 전략을 모두 지우는 과정을 IDSDS 라 부르고, 유한 게임이므로 유한 번 만에 끝난다고 적는다. 차례와 무관하다는 (5)가 Remark 1.5 에 진술되어 있다. 약하게 지배되는 전략도 지울 때 차례에 따라 끝이 달라지는 4 × 2 게임이 p.30–31 에 있고, 그 때문에 Definition 1.8 은 단계마다 모두 지우게 정한다. Exercise 1.10, 1.11, 1.13 은 주어진 게임에서 되풀이 제거를 하는 문제이다. 그 가운데 Exercise 1.11 은 3 × 3 게임이고 예시 '전략을 하나씩 네 번 지우는 과정' 과 같은 종류이다. 되풀이 제거로 프로필 하나가 남으면 그것이 내시 균형이라는 말이 p.34 에 있다((6)의 (i)). 소절 번호 1.5.1 은 출처에 두 번 나온다."
  - ref: knight-game-theory-course
    loc: "Chapter 3 - Dominance, Content/Chapter_03-Dominance.md:99–128; Homework 1, Homework/Homework_1.md:24–50"
    checked: original
    note: "2 × 3 게임에서 지배되는 전략을 차례로 지우는 예가 둘 있다. 첫 예는 강한 지배만으로 세 번 만에 프로필 하나가 남고, 예시 '전략을 하나씩 네 번 지우는 과정' 이 같은 종류이다. 둘째 예는 약한 지배도 쓴다. Homework 1 의 문제 3 은 네 게임에서 지배되는 전략을 차례로 지우게 하고, 이 방법으로 다룰 수 없는 게임이 언제 나오는지를 묻는다."
  - ref: apt-simon-extensive-games
    loc: "2 Preliminaries on strategic games, p.6"
    checked: original
    note: "약하게 지배되는 전략을 되풀이해 지우는 IEWDS 를 정의하고, 유한 게임이 그것으로 풀리면 남은 프로필이 모두 처음 게임의 내시 균형이라는 것을 'that we shall not prove' 라며 진술한다. (7)의 (i)과 같은 종류의 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한 게임 하나를 [[strategic-form-game|전략형 게임]]의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$이고, 사람 $i$의 전략의 집합 $S_i$는 공집합이 아닌 유한집합이며, 이득 함수는 $u_i : S \to \mathbb{R}$이다. "강하게 지배한다", "약하게 지배한다"는 [[dominated-strategy|지배되는 전략과 우월 전략]]의 것이고, 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다.

**전략 목록.** $i \in I$마다 $\emptyset \ne R_i \subseteq S_i$일 때 $\mathbf{R} = (R_1, \dots, R_N)$을 이 게임의 **전략 목록**이라 한다. $S_1, \dots, S_N$으로 된 목록을 **처음 목록** $\mathbf{S}$라 한다. 목록 $\mathbf{R}$, $\mathbf{Q}$에 대하여 모든 $i$에서 $Q_i \subseteq R_i$이면 $\mathbf{Q} \subseteq \mathbf{R}$로 쓴다. 두 목록은 모든 $i$에서 $Q_i = R_i$일 때 같다. $R_{-i}$는 모든 $j \in I - \{i\}$에서 $t(j) \in R_j$인 $t \in S_{-i}$ 전체의 집합이다. $R_1, \dots, R_N$으로 제한한 게임을 $\mathbf{R}$로 제한한 게임이라 한다.

**목록에서의 지배.** $a, b \in R_i$라 하자. $\mathbf{R}$로 제한한 게임에서 $b$가 $a$를 강하게 지배할 때, 곧 모든 $t \in R_{-i}$에서 $u_i(a, t) < u_i(b, t)$일 때, **$\mathbf{R}$에서** $b$가 $a$를 강하게 지배한다고 한다. $\mathbf{R}$에서 $a$를 강하게 지배하는 $R_i$의 원소가 있으면 $a$는 $\mathbf{R}$에서 강하게 지배된다고 한다. 약하게 지배한다는 것도 같은 방법으로 $\mathbf{R}$로 제한한 게임에서 정한다. 처음 게임에서 강하게 지배한다는 말은 $\mathbf{S}$에서 강하게 지배한다는 말이고, $\mathbf{R}$에서 강하게 지배한다는 말과 다르다.

**제거.** $\mathbf{R}$, $\mathbf{R}'$이 목록이고 $\mathbf{R}' \subseteq \mathbf{R}$, $\mathbf{R}' \ne \mathbf{R}$이며, 모든 $i \in I$에서 $R_i - R_i'$의 모든 원소가 $\mathbf{R}$에서 강하게 지배될 때, $\mathbf{R}'$을 $\mathbf{R}$에서 **제거 한 번**으로 얻은 목록이라 한다. 한 번에 한 사람의 전략 하나만 지워도 되고, 여러 사람의 전략을 여럿 지워도 된다. 지워지는 전략을 $\mathbf{R}$에서 강하게 지배하는 전략이 함께 지워져도 된다. $m \ge 0$이 정수이고 $\mathbf{R}^{(0)} = \mathbf{S}$이며, $0 \le k < m$인 모든 정수 $k$에서 $\mathbf{R}^{(k+1)}$이 $\mathbf{R}^{(k)}$에서 제거 한 번으로 얻은 목록일 때, 목록의 열 $\mathbf{R}^{(0)}, \dots, \mathbf{R}^{(m)}$을 길이 $m$인 **제거 과정**이라 한다. 모든 $i$에서 $R_i^{(m)}$의 어떤 원소도 $\mathbf{R}^{(m)}$에서 강하게 지배되지 않으면 이 과정이 **끝났다**고 하고 $\mathbf{R}^{(m)}$을 그 과정의 **끝 목록**이라 한다.

다음이 성립한다. (1)–(4)에서 $\mathbf{R}$, $\mathbf{Q}$는 목록이고 $i \in I$이다.

1. (목록을 줄일 때) $\mathbf{Q} \subseteq \mathbf{R}$이고 $a, b \in Q_i$라 하자. $\mathbf{R}$에서 $b$가 $a$를 강하게 지배하면 $\mathbf{Q}$에서도 $b$가 $a$를 강하게 지배한다.
2. (남는 전략) $j \in I$마다 $R_j' \subseteq R_j$이고 $R_j - R_j'$의 모든 원소가 $\mathbf{R}$에서 강하게 지배된다고 하자. $R_j'$이 공집합이 아니라는 것은 가정하지 않는다.
   - (i) 모든 $j$에서 $R_j' \ne \emptyset$이다. 따라서 $\mathbf{R}' = (R_1', \dots, R_N')$은 목록이다.
   - (ii) $a \in R_i$가 $\mathbf{R}$에서 강하게 지배되면, $\mathbf{R}$에서 $a$를 강하게 지배하는 $R_i'$의 원소가 있다.
   - (iii) $a \in R_i'$이 $\mathbf{R}$에서 강하게 지배되면 $\mathbf{R}'$에서도 강하게 지배된다.
3. (유한 번 만에 끝난다) 제거 과정의 길이는 많아야 $\sum_{i \in I} |S_i| - N$이다. 모든 제거 과정은 뒤에 목록을 더 이어(이미 끝났으면 잇지 않고) 끝난 제거 과정으로 만들 수 있다. 특히 끝난 제거 과정이 있다.
4. (순수 내시 균형) $\mathbf{R}'$이 $\mathbf{R}$에서 제거 한 번으로 얻은 목록이면, $\mathbf{R}$로 제한한 게임의 순수 내시 균형 전체의 집합과 $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형 전체의 집합은 같다. 따라서 제거 과정에 나오는 모든 목록에서, 그 목록으로 제한한 게임의 순수 내시 균형은 처음 게임의 순수 내시 균형과 같다.
5. (차례와 무관하다) 끝난 두 제거 과정의 끝 목록은 같다.
6. (끝 목록이 말해 주는 것) $(E_1, \dots, E_N)$이 끝 목록이라 하자.
   - (i) 모든 $i$에서 $E_i$의 원소가 $a_i$ 하나뿐이면 $(a_1, \dots, a_N)$은 처음 게임의 하나뿐인 순수 내시 균형이다.
   - (ii) $s$가 처음 게임의 순수 내시 균형이면 모든 $i$에서 $s(i) \in E_i$이다.
7. (약하게 지배되는 전략을 지울 때) 제거 한 번, 제거 과정, 끝 목록의 정의에서 "강하게"를 모두 "약하게"로 바꾼 것을 **약한 제거** 한 번, 약한 제거의 과정, 그 끝 목록이라 하자.
   - (i) $\mathbf{R}'$이 $\mathbf{R}$에서 약한 제거 한 번으로 얻은 목록이면, $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형은 모두 $\mathbf{R}$로 제한한 게임의 순수 내시 균형이다.
   - (ii) (4)와 (5)는 약한 제거에서는 성립하지 않는다. [[matrix|행렬]]
     $$
     \begin{aligned}
     A &= \begin{pmatrix} 2 & 1 \\ 2 & 0 \end{pmatrix}, \\
     B &= \begin{pmatrix} 3 & 3 \\ 5 & 4 \end{pmatrix}
     \end{aligned}
     $$
     로 적은 게임의 순수 내시 균형은 정확히 $(1, 1)$, $(1, 2)$, $(2, 1)$이고, 약한 제거의 과정의 끝 목록은 정확히 $(\{1\}, \{1, 2\})$, $(\{1, 2\}, \{1\})$, $(\{1\}, \{1\})$의 셋이다.
:::

:::english
One finite game is given in the notation of the entry on strategic form games. Thus the set of players is $I = \{1, \dots, N\}$, the strategy set $S_i$ of player $i$ is a nonempty finite set, and the payoff functions are $u_i : S \to \mathbb{R}$. "Strictly dominates" and "weakly dominates" are those of the entry on dominated and dominant strategies, and pure Nash equilibria are those of the entry on best responses and pure Nash equilibria.

**Strategy lists.** If $\emptyset \ne R_i \subseteq S_i$ for each $i \in I$, then $\mathbf{R} = (R_1, \dots, R_N)$ is called a **strategy list** of the game. The list formed by $S_1, \dots, S_N$ is called the **initial list** $\mathbf{S}$. For lists $\mathbf{R}$, $\mathbf{Q}$ we write $\mathbf{Q} \subseteq \mathbf{R}$ if $Q_i \subseteq R_i$ for every $i$. Two lists are equal when $Q_i = R_i$ for every $i$. The set $R_{-i}$ consists of all $t \in S_{-i}$ with $t(j) \in R_j$ for every $j \in I - \{i\}$. The game restricted to $R_1, \dots, R_N$ is called the game restricted to $\mathbf{R}$.

**Dominance in a list.** Let $a, b \in R_i$. If $b$ strictly dominates $a$ in the game restricted to $\mathbf{R}$, that is, if $u_i(a, t) < u_i(b, t)$ for every $t \in R_{-i}$, we say that $b$ strictly dominates $a$ **in $\mathbf{R}$**. If some element of $R_i$ strictly dominates $a$ in $\mathbf{R}$, we say that $a$ is strictly dominated in $\mathbf{R}$. Weak dominance in $\mathbf{R}$ is defined in the same way in the game restricted to $\mathbf{R}$. Strict dominance in the original game means strict dominance in $\mathbf{S}$, and it is different from strict dominance in $\mathbf{R}$.

**Elimination.** Let $\mathbf{R}$, $\mathbf{R}'$ be lists with $\mathbf{R}' \subseteq \mathbf{R}$ and $\mathbf{R}' \ne \mathbf{R}$ such that, for every $i \in I$, every element of $R_i - R_i'$ is strictly dominated in $\mathbf{R}$. Then $\mathbf{R}'$ is said to be obtained from $\mathbf{R}$ by **one elimination**. One elimination may remove a single strategy of a single player, or several strategies of several players. A strategy that strictly dominates a removed strategy in $\mathbf{R}$ may be removed at the same time. Let $m \ge 0$ be an integer. A sequence of lists $\mathbf{R}^{(0)}, \dots, \mathbf{R}^{(m)}$ with $\mathbf{R}^{(0)} = \mathbf{S}$ such that $\mathbf{R}^{(k+1)}$ is obtained from $\mathbf{R}^{(k)}$ by one elimination for every integer $k$ with $0 \le k < m$ is called an **elimination process** of length $m$. If, for every $i$, no element of $R_i^{(m)}$ is strictly dominated in $\mathbf{R}^{(m)}$, the process is said to be **finished** and $\mathbf{R}^{(m)}$ is called its **final list**.

The following hold. In (1)–(4), $\mathbf{R}$, $\mathbf{Q}$ are lists and $i \in I$.

1. (Shrinking a list) Let $\mathbf{Q} \subseteq \mathbf{R}$ and $a, b \in Q_i$. If $b$ strictly dominates $a$ in $\mathbf{R}$, then $b$ strictly dominates $a$ in $\mathbf{Q}$.
2. (Strategies that remain) For each $j \in I$ let $R_j' \subseteq R_j$, and suppose that every element of $R_j - R_j'$ is strictly dominated in $\mathbf{R}$. We do not assume that the sets $R_j'$ are nonempty.
   - (i) $R_j' \ne \emptyset$ for every $j$. Hence $\mathbf{R}' = (R_1', \dots, R_N')$ is a list.
   - (ii) If $a \in R_i$ is strictly dominated in $\mathbf{R}$, then some element of $R_i'$ strictly dominates $a$ in $\mathbf{R}$.
   - (iii) If $a \in R_i'$ is strictly dominated in $\mathbf{R}$, it is strictly dominated in $\mathbf{R}'$ as well.
3. (The process ends after finitely many steps) The length of an elimination process is at most $\sum_{i \in I} |S_i| - N$. Every elimination process can be made into a finished one by adding further lists at the end (none if it is already finished). In particular there is a finished elimination process.
4. (Pure Nash equilibria) If $\mathbf{R}'$ is obtained from $\mathbf{R}$ by one elimination, then the set of all pure Nash equilibria of the game restricted to $\mathbf{R}$ and that of the game restricted to $\mathbf{R}'$ are equal. Hence, for every list occurring in an elimination process, the pure Nash equilibria of the game restricted to that list are the same as those of the original game.
5. (Independence of the order) The final lists of two finished elimination processes are equal.
6. (What the final list tells) Let $(E_1, \dots, E_N)$ be a final list.
   - (i) If, for every $i$, the set $E_i$ has only one element $a_i$, then $(a_1, \dots, a_N)$ is the only pure Nash equilibrium of the original game.
   - (ii) If $s$ is a pure Nash equilibrium of the original game, then $s(i) \in E_i$ for every $i$.
7. (Eliminating weakly dominated strategies) Replace "strictly" by "weakly" everywhere in the definitions of one elimination, elimination processes and final lists, and speak of one **weak elimination**, processes of weak elimination and their final lists.
   - (i) If $\mathbf{R}'$ is obtained from $\mathbf{R}$ by one weak elimination, then every pure Nash equilibrium of the game restricted to $\mathbf{R}'$ is a pure Nash equilibrium of the game restricted to $\mathbf{R}$.
   - (ii) (4) and (5) do not hold for weak elimination. The pure Nash equilibria of the game written with the matrices
     $$
     \begin{aligned}
     A &= \begin{pmatrix} 2 & 1 \\ 2 & 0 \end{pmatrix}, \\
     B &= \begin{pmatrix} 3 & 3 \\ 5 & 4 \end{pmatrix}
     \end{aligned}
     $$
     are exactly $(1, 1)$, $(1, 2)$, $(2, 1)$, and the final lists of processes of weak elimination are exactly the three lists $(\{1\}, \{1, 2\})$, $(\{1, 2\}, \{1\})$, $(\{1\}, \{1\})$.
:::

## 직관

강하게 지배되는 전략은 순수 내시 균형에 들지 않습니다. 그러니 순수 내시 균형을 찾을 때는 처음부터 지워 놓고 시작해도 됩니다. 한 사람의 전략을 지우면 다른 사람이 견주어야 할 $t$가 줄어듭니다. 전에는 어떤 $t$에서 이득이 뒤집혀 있어 강하게 지배되지 않던 전략이, 그 $t$가 없어지고 나면 강하게 지배될 수 있습니다. 그래서 지우고 다시 보는 일을 되풀이합니다.

지울 때 걱정되는 것이 둘 있습니다. 첫째는 $a$를 지울 근거가 된 $b$도 함께 지워지는 경우입니다. 근거가 사라졌는데 $a$를 지워도 되는지 묻게 됩니다. (2)의 (ii)가 답입니다. 전략이 유한 개이면 $a$를 강하게 지배하면서 스스로는 강하게 지배되지 않는 전략이 있고, 그런 전략은 지워지지 않습니다. 지우는 근거는 늘 남은 것 가운데에서 다시 찾을 수 있습니다.

둘째는 차례입니다. 행을 먼저 지우느냐 열을 먼저 지우느냐, 하나씩 지우느냐 한꺼번에 지우느냐에 따라 과정은 여러 가지입니다. (5)는 끝까지 가면 모두 같은 곳에 닿는다는 말입니다. 중요한 까닭은 (2)의 (iii)에 있습니다. 지금 지울 수 있는 전략은 다른 것을 먼저 지운 뒤에도 여전히 지울 수 있습니다. 미룬다고 기회가 없어지지 않습니다.

약하게 지배되는 전략은 사정이 다릅니다. 약하게 지배한다고 하려면 이득이 정말로 커지는 $t$가 하나는 있어야 하는데, 그 $t$가 지워지면 두 전략의 이득이 똑같아져 버립니다. 미루는 사이에 지울 근거가 없어질 수 있고, 그래서 차례에 따라 끝이 달라집니다.

## 증명

:::idea
지워진 전략마다, 그것을 강하게 지배하면서 지워지지 않은 전략이 있다. (4)는 이 사실에서 바로 나온다. (5)는 한 과정의 끝 목록에 드는 전략이 다른 과정에서 지워질 수 없다는 것을 귀납법으로 보인다.
:::

:::hint
(2)의 (ii)에는 유한한 전략 집합에 대한 지배되는 전략과 우월 전략 항목의 (3)의 (ii)를 $\mathbf{R}$로 제한한 게임에 쓰십시오.
:::

:::hint
(5)에서 끝 목록 $\mathbf{Q}$의 원소 $a$가 다른 과정에서 지워진다고 합시다. $\mathbf{Q}$에 남은 $t$마다 $a$보다 이득이 큰 전략들의 집합 $T$를 생각하고, $\mathbf{Q}$에 이르는 과정의 모든 목록에 $T$의 원소가 남아 있다는 것을 보이십시오.
:::

:::proof
전략형 게임의 (5)에 의해 목록 $\mathbf{R}$로 제한한 게임은 전략형 게임이고 $R_{-i} \subseteq S_{-i}$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $R_i$는 유한집합이므로 이것은 유한 게임이다. 그래서 전략형 게임, 지배되는 전략과 우월 전략, 최적 대응과 순수 내시 균형 항목의 진술을 제한한 게임에도 쓸 수 있다.

**(1)의 증명.** $Q_{-i} \subseteq R_{-i}$이므로, 모든 $t \in R_{-i}$에서 $u_i(a, t) < u_i(b, t)$이면 모든 $t \in Q_{-i}$에서도 그렇다.

**(2)의 증명.** (ii) $a \in R_i$가 $\mathbf{R}$에서 강하게 지배된다고 하자. $R_i$가 유한집합이므로 지배되는 전략과 우월 전략의 (3)의 (ii)에 의해, $\mathbf{R}$에서 $a$를 강하게 지배하면서 스스로는 $\mathbf{R}$에서 강하게 지배되지 않는 $b \in R_i$가 있다. $R_i - R_i'$의 원소는 모두 $\mathbf{R}$에서 강하게 지배되므로 $b \in R_i'$이다.

(i) $j \in I$라 하자. $R_j$가 유한집합이므로 같은 항목의 (3)의 (i)에 의해 $\mathbf{R}$에서 강하게 지배되지 않는 $R_j$의 원소가 있고, 그것은 $R_j - R_j'$의 원소가 아니므로 $R_j'$의 원소이다.

(iii) (ii)에 의해 $\mathbf{R}$에서 $a$를 강하게 지배하는 $b \in R_i'$이 있다. $a, b \in R_i'$이고 $\mathbf{R}' \subseteq \mathbf{R}$이므로 (1)에 의해 $\mathbf{R}'$에서도 $b$가 $a$를 강하게 지배한다.

**(3)의 증명.** 목록 $\mathbf{R}$에 대하여
$$
D(\mathbf{R}) = \{(i, a) : i \in I,\ a \in R_i\}
$$
로 두자. $i$마다 $(i, a)$를 $a$로 보내는 함수는 $\{(i, a) : a \in R_i\}$에서 $R_i$로의 전단사이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)와 (6)을 $D(\mathbf{R})$ 위의 상수 $1$과 $(i, a)$를 $i$로 보내는 함수에 쓰면 $|D(\mathbf{R})| = \sum_{i \in I} |R_i|$이다. $D(\mathbf{R})$이 유한집합인 것은 $I$와 $S_1 \cup \dots \cup S_N$이 유한집합이고 같은 항목의 (7)과 유한집합의 부분집합의 (1)이 있기 때문이다. $R_i \ne \emptyset$이므로 $(i, a)$를 $i$로 보내는 함수 $D(\mathbf{R}) \to I$는 전사이고, [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $N \le |D(\mathbf{R})|$이다.

$\mathbf{R}'$이 $\mathbf{R}$에서 제거 한 번으로 얻은 목록이면 $D(\mathbf{R}') \subseteq D(\mathbf{R})$이고 $D(\mathbf{R}') \ne D(\mathbf{R})$이므로 유한집합의 부분집합의 (2)에 의해 $|D(\mathbf{R}')| < |D(\mathbf{R})|$이고, 정수이므로 $|D(\mathbf{R}')| \le |D(\mathbf{R})| - 1$이다. 따라서 길이 $m$인 제거 과정에서 [[mathematical-induction|귀납법]]에 의해 $0 \le k \le m$인 모든 $k$에서 $|D(\mathbf{R}^{(k)})| \le |D(\mathbf{S})| - k$이다. $k = m$일 때 $N \le |D(\mathbf{S})| - m$이므로 $m \le |D(\mathbf{S})| - N$이다.

제거 과정 하나를 잡고, 그 과정의 뒤에 목록을 $0$개 이상 이어 만든 제거 과정의 길이 전체의 집합을 $L$이라 하자. 잡은 과정의 길이가 $L$에 들므로 $L \ne \emptyset$이고, $L$은 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소 $m$을 갖는다. 길이가 $m$이고 잡은 과정을 이은 제거 과정 $\mathbf{R}^{(0)}, \dots, \mathbf{R}^{(m)}$이 끝나지 않았다면, $\mathbf{R}^{(m)}$에서 강하게 지배되는 $a \in R_i^{(m)}$이 어떤 $i$에 대하여 있다. $R_i^{(m)}$에서 $a$만 빼고 나머지 집합은 그대로 둔 것은 (2)의 (i)에 의해 목록이고 $\mathbf{R}^{(m)}$에서 제거 한 번으로 얻은 것이다. 이것을 뒤에 이으면 길이가 $m + 1$인 과정이 되어 $m$이 최대라는 것과 어긋난다. 따라서 이 과정은 끝났다. 처음 목록 하나로 된 길이 $0$인 과정이 있으므로 끝난 제거 과정이 있다.

**(4)의 증명.** $s$가 $\mathbf{R}$로 제한한 게임의 순수 내시 균형이라 하자. 지배되는 전략과 우월 전략의 (2)에 의해 $s(i)$는 $\mathbf{R}$에서 강하게 지배되지 않으므로 모든 $i$에서 $s(i) \in R_i'$이다. 모든 $a \in R_i'$에서 $a \in R_i$이므로 $u_i(a, s_{-i}) \le u_i(s)$이고, $s$는 $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형이다.

거꾸로 $s$가 $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형인데 $\mathbf{R}$로 제한한 게임에서는 그렇지 않다고 하자. 최적 대응과 순수 내시 균형의 (1)의 (ii)에 의해 $u_i(s) < u_i(b, s_{-i})$인 $i \in I$와 $b \in R_i$가 있다. $s$가 $\mathbf{R}'$에서 순수 내시 균형이므로 $b \notin R_i'$이고, $b$는 $\mathbf{R}$에서 강하게 지배된다. (2)의 (ii)에 의해 $\mathbf{R}$에서 $b$를 강하게 지배하는 $c \in R_i'$이 있다. $s_{-i} \in R_{-i}' \subseteq R_{-i}$이므로 $u_i(s) < u_i(b, s_{-i}) < u_i(c, s_{-i})$이다. 이것은 $s$가 $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형이라는 것과 어긋난다.

둘째 문장은 과정에 나오는 목록의 번호에 대한 귀납법으로 나온다. $\mathbf{S}$로 제한한 게임은 처음 게임이다.

**(5)의 증명.** 끝난 제거 과정 $\mathbf{R}^{(0)}, \dots, \mathbf{R}^{(m)}$과 $\mathbf{Q}^{(0)}, \dots, \mathbf{Q}^{(q)}$가 있다고 하고, $\mathbf{Q} = \mathbf{Q}^{(q)}$로 두자.

*$0 \le k \le m$인 모든 정수 $k$에서 $\mathbf{Q} \subseteq \mathbf{R}^{(k)}$이다.* $k$에 대한 귀납법으로 보인다. $\mathbf{R}^{(0)} = \mathbf{S}$이므로 $k = 0$이면 성립한다. $k < m$이고 $\mathbf{Q} \subseteq \mathbf{R}^{(k)}$인데 $\mathbf{Q} \subseteq \mathbf{R}^{(k+1)}$은 아니라고 하자. 그러면 $a \in Q_i$이고 $a \notin R_i^{(k+1)}$인 $i$와 $a$가 있다. $a \in R_i^{(k)}$이므로 $a$는 $k + 1$번째 제거에서 지워진 것이고, $\mathbf{R}^{(k)}$에서 $a$를 강하게 지배하는 $b \in R_i^{(k)}$가 있다.
$$
\begin{aligned}
T = \{c \in S_i : {}&\text{모든 } t \in Q_{-i} \text{에서} \\
&u_i(a, t) < u_i(c, t)\}
\end{aligned}
$$
로 두자. $Q_{-i} \subseteq R_{-i}^{(k)}$이므로 $b \in T$이다.

$0 \le j \le q$인 모든 정수 $j$에서 $T \cap Q_i^{(j)} \ne \emptyset$임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 $Q_i^{(0)} = S_i$이므로 $b$가 원소이다. $j < q$이고 $c \in T \cap Q_i^{(j)}$라 하자. $c \in Q_i^{(j+1)}$이면 $c \in T \cap Q_i^{(j+1)}$이다. $c \notin Q_i^{(j+1)}$이면 $c$는 $\mathbf{Q}^{(j)}$에서 강하게 지배되므로, (2)의 (ii)에 의해 $\mathbf{Q}^{(j)}$에서 $c$를 강하게 지배하는 $c' \in Q_i^{(j+1)}$이 있다. $\mathbf{Q} \subseteq \mathbf{Q}^{(j)}$에서 $Q_{-i} \subseteq Q_{-i}^{(j)}$이므로 모든 $t \in Q_{-i}$에서
$$
u_i(a, t) < u_i(c, t) < u_i(c', t)
$$
이고, 따라서 $c' \in T \cap Q_i^{(j+1)}$이다.

$j = q$로 두면 $T \cap Q_i$의 원소 $c$가 있다. $a, c \in Q_i$이고 모든 $t \in Q_{-i}$에서 $u_i(a, t) < u_i(c, t)$이므로 $a$는 $\mathbf{Q}$에서 강하게 지배된다. 이것은 둘째 과정이 끝났다는 것과 어긋난다. 따라서 $\mathbf{Q} \subseteq \mathbf{R}^{(k+1)}$이다.

$k = m$으로 두면 $\mathbf{Q} \subseteq \mathbf{R}^{(m)}$이다. 이 논법은 첫째 과정이 끝났다는 것을 쓰지 않았고 둘째 과정이 끝났다는 것만 썼다. 첫째 과정도 끝났으므로 두 과정의 자리를 바꾸면 $\mathbf{R}^{(m)} \subseteq \mathbf{Q}$를 얻는다. 따라서 두 끝 목록은 같다.

**(6)의 증명.** (i) 모든 전략의 집합의 원소가 하나인 게임에서는 프로필 $(a_1, \dots, a_N)$ 하나뿐이고, 순수 내시 균형의 조건은 $u_i(a_i, s_{-i}) \le u_i(s)$뿐이므로 그 프로필은 순수 내시 균형이다. (4)에 의해 처음 게임의 순수 내시 균형도 이것 하나뿐이다. (ii) (4)에 의해 $s$는 끝 목록으로 제한한 게임의 순수 내시 균형이므로 그 게임의 프로필이다.

**(7)의 증명.** (i) 먼저 다음을 보인다. *$b \in R_i$가 $\mathbf{R}$에서 약하게 지배되면, $\mathbf{R}$에서 $b$를 약하게 지배하는 $R_i'$의 원소가 있다.* $\mathbf{R}$에서 $b$를 약하게 지배하는 $R_i$의 원소 전체의 집합을 $T$라 하고, $c \in T$마다 $\mathbf{R}$에서 $c$를 약하게 지배하는 $T$의 원소 전체의 집합을 $T_c$라 하자. $T \ne \emptyset$이므로 정렬 원리의 (가)에 의해 $|T_c|$($c \in T$)의 최솟값이 있고, 그 값을 갖는 $c \in T$가 있다. $c \notin R_i'$이라 하자. 그러면 $\mathbf{R}$에서 $c$를 약하게 지배하는 $d \in R_i$가 있다. 지배되는 전략과 우월 전략의 (1)의 (ii)에 의해 약하게 지배된다는 관계는 $R_i$ 위의 [[partial-order|엄격한 부분순서]]이다. 추이적이므로 $d \in T$이고 $T_d \subseteq T_c$이며, $d \in T_c$이지만 비반사적이므로 $d \notin T_d$이다. 유한집합의 부분집합의 (2)에 의해 $|T_d| < |T_c|$이고, 이것은 $c$를 잡은 방법과 어긋난다. 따라서 $c \in R_i'$이다.

$s$가 $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형인데 $\mathbf{R}$로 제한한 게임에서는 그렇지 않다고 하자. (4)의 증명과 같이 $u_i(s) < u_i(b, s_{-i})$이고 $b \in R_i - R_i'$인 $i$와 $b$가 있고, 위에서 보인 것에 의해 $\mathbf{R}$에서 $b$를 약하게 지배하는 $c \in R_i'$이 있다. $s_{-i} \in R_{-i}$이므로 $u_i(s) < u_i(b, s_{-i}) \le u_i(c, s_{-i})$이고, 이것은 $s$가 $\mathbf{R}'$으로 제한한 게임의 순수 내시 균형이라는 것과 어긋난다.

(ii) $A$의 첫째 열은 두 성분이 같고 둘째 열은 $0 < 1$이다. $B$의 첫째 행은 두 성분이 같고 둘째 행은 $4 < 5$이다. $A$의 열마다 가장 큰 성분과 $B$의 행마다 가장 큰 성분이 만나는 자리는 $(1, 1)$, $(1, 2)$, $(2, 1)$이고, $(2, 2)$에서는 사람 $1$만 바꾸면 이득이 $0$에서 $1$로 는다. 따라서 순수 내시 균형은 앞의 셋이다.

처음 목록에서는 두 사람 모두 전략 $1$이 전략 $2$를 약하게 지배하고, 전략 $1$은 약하게 지배되지 않는다. 그래서 첫 번째 약한 제거는 사람 $1$의 전략 $2$만, 사람 $2$의 전략 $2$만, 또는 둘 다를 지우는 세 가지이다. 사람 $1$의 전략 $2$만 지우면 $(\{1\}, \{1, 2\})$가 남고 사람 $2$의 이득은 $3$과 $3$으로 같으므로 약하게 지배되는 전략이 없다. 사람 $2$의 전략 $2$만 지우면 $(\{1, 2\}, \{1\})$이 남고 사람 $1$의 이득은 $2$와 $2$로 같으므로 역시 없다. 둘 다 지우면 $(\{1\}, \{1\})$이 남는다. 세 경우 모두 과정이 거기서 끝나므로 끝 목록은 이 셋이고, (5)는 성립하지 않는다. 첫째 경우에는 $(2, 1)$이, 둘째 경우에는 $(1, 2)$가 남은 게임의 프로필이 아니므로 (4)도 성립하지 않는다.
:::

## 예시와 반례

:::example[전략을 하나씩 네 번 지우는 과정]
$$
\begin{aligned}
A &= \begin{pmatrix} 5 & 2 & 3 \\ 1 & 4 & 6 \\ 0 & 3 & 5 \end{pmatrix}, \\
B &= \begin{pmatrix} 2 & 5 & 4 \\ 3 & 1 & 6 \\ 9 & 0 & 2 \end{pmatrix}
\end{aligned}
$$
로 적은 게임을 봅시다. 처음에는 사람 $1$의 전략 $3$만 강하게 지배됩니다(행 $2$의 성분이 모두 더 큽니다). 이것을 지우면 $B$의 첫째 열은 $2, 3$, 셋째 열은 $4, 6$이 되어 사람 $2$의 전략 $1$이 강하게 지배됩니다. 셋째 행이 있을 때는 $9$와 $2$ 때문에 그렇지 않았습니다. 다음에는 사람 $1$의 전략 $1$이($2 < 4$, $3 < 6$), 마지막에는 사람 $2$의 전략 $2$가($1 < 6$) 지워집니다. 전략을 하나씩 네 번 지워 끝 목록 $(\{2\}, \{3\})$을 얻었으므로, (6)의 (i)에 의해 $(2, 3)$이 하나뿐인 순수 내시 균형입니다. (3)의 상한은 $3 + 3 - 2 = 4$이고 여기서는 상한과 같습니다.
:::

:::counterexample[지울 전략이 없는데 순수 내시 균형이 하나인 게임]
(6)의 (i)의 역은 성립하지 않습니다.
$$
\begin{aligned}
A &= \begin{pmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 1 & 1 & 1 \end{pmatrix}, \\
B &= \begin{pmatrix} 0 & 3 & 1 \\ 3 & 0 & 1 \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
로 적은 게임에서 $A$의 열마다 가장 큰 성분은 행 $1$, $2$, $3$에 하나씩 있으므로 사람 $1$의 어느 전략도 강하게 지배되지 않습니다. $B$의 행마다 가장 큰 성분은 열 $2$, $1$, $3$에 하나씩 있으므로 사람 $2$의 전략도 그렇습니다. 처음 목록이 그대로 끝 목록이지만, 두 표시가 만나는 자리는 $(3, 3)$ 하나이므로 순수 내시 균형은 하나뿐입니다.
:::

:::counterexample[한 구간을 전략의 집합으로 할 때]
전략의 집합이 유한하다는 가정을 빼면 (2), (4), (5)가 모두 깨질 수 있습니다. $N = 1$, $S_1 = \{x \in \mathbb{R} : 0 < x < 1\}$이고 $s(1) = x$일 때 $u_1(s) = x$라 하고, 제거를 같은 말로 정합시다. $x$마다 $\frac{x + 1}{2}$이 $x$를 강하게 지배하므로 모든 전략이 강하게 지배됩니다. 그래서 한꺼번에 모두 지우면 공집합이 남습니다. $\frac{1}{2}$만 남기고 모두 지우면 $\{\frac{1}{2}\}$에서, $\frac{1}{3}$만 남기고 모두 지우면 $\{\frac{1}{3}\}$에서 과정이 끝나므로 끝이 하나로 정해지지 않습니다. 원소가 하나 남은 게임에는 순수 내시 균형이 있지만 처음 게임에는 없습니다.
:::

## 확인 질문

:::check[처음 게임에서 강하게 지배되지 않던 전략이 제거 과정에서 지워질 수 있습니까?]
있습니다. $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$로 적은 게임에서 사람 $1$의 전략 $2$는 둘째 열에서 이득이 더 크므로 처음 게임에서는 강하게 지배되지 않습니다. 사람 $2$의 전략 $2$는 전략 $1$로 강하게 지배되므로 지웁니다. 남은 목록 $(\{1, 2\}, \{1\})$에서는 $0 < 1$이므로 사람 $1$의 전략 $2$가 강하게 지배됩니다.
:::

:::check[한 번에 여럿을 지우는 제거를, 하나씩 지우는 제거 여러 번으로 바꿀 수 있습니까?]
있습니다. $\mathbf{R}$에서 강하게 지배되는 전략 가운데 하나를 먼저 지워 $\mathbf{R}'$을 얻었다고 합시다. 남아 있는 나머지는 (2)의 (iii)에 의해 $\mathbf{R}'$에서도 강하게 지배되므로 이어서 지울 수 있습니다. 이것을 지울 것이 없어질 때까지 되풀이하면 처음에 한 번에 지운 것과 같은 목록에 닿습니다.
:::
