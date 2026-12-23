---
title: 전개형 게임의 예
title_en: Examples of Extensive Form Games
aliases: [전개형 게임의 예, 진입 저지 게임, 최후통첩 게임, 지네 게임, 차례로 고르는 게임, 슈타켈베르크 게임, entry game, ultimatum game, centipede game, Stackelberg game]
kind: proposition
field: game-theory
msc: ["91A18", "91A05"]
level: undergrad
summary: 역진 귀납을 네 가지 꼴의 게임에 쓴다. 진입 저지 꼴의 게임에는 순수 내시 균형이 둘이고 부분게임 완전 균형이 하나이다. 최후통첩 게임의 순수 내시 균형과 부분게임 완전 균형을 모두 구하고, 지네 게임의 부분게임 완전 균형은 모든 이력에서 멈추는 것 하나뿐임을 보인다. 두 사람이 표의 행과 열을 차례로 고를 때 먼저 고르는 사람의 이득을 동시에 고를 때와 견준다.
requires: [matrix, strategic-form-game, pure-nash-equilibrium, dominated-strategy, extensive-form-game, strategies-in-extensive-form, subgame-perfect-equilibrium, backward-induction]
proof: full
sources:
  - ref: apt-simon-extensive-games
    loc: "4 Extensive games, Example 3, p.11, Example 6, p.12–13, Example 7, p.14; 5.1 Definition and examples, Example 9, p.16; 5.3 Special classes of extensive games, p.21"
    checked: original
    note: "(2)는 Example 3, 6, 9 의 'Ultimatum game' 이다. 출처에서는 첫 사람이 0부터 100까지의 수 가운데 자기 몫을 고르고, 이 항목에서는 0부터 n까지의 정수 가운데 상대에게 줄 몫을 고른다. 부분게임 완전 균형이 둘이라는 것은 Example 9 에 있다. Example 6 은 첫 사람이 100 을 고르고 둘째 사람이 모두 거절하는 것 말고는, 순수 내시 균형이 모두 첫 사람이 고른 x 를 둘째 사람이 받는 꼴이라고 적는다. 첫 사람의 몫이 0 인 제안만 둘째 사람이 받고 나머지를 거절하며 첫 사람이 100 을 고르는 프로필도 순수 내시 균형인데, 출처가 적은 두 꼴의 어느 쪽에도 들지 않는다. (2)의 (i)의 둘째 경우가 이것을 품는다. (3)은 Example 7 의 'centipede game' 과 같은 종류이고, 출처의 것은 이득이 정해진 여섯 단계의 게임이다. 모든 순수 내시 균형의 결과가 처음에 멈추는 것이라는 말은 p.14 에, 부분게임 완전 균형이 모든 이력에서 멈추는 것 하나라는 말은 p.21 에 있다. 확인 질문 '지네 게임의 부분게임 완전 균형이 하나뿐이라는 것을 역진 귀납의 (3)으로 바로 얻을 수 있습니까?' 의 물음도 p.21 과 겹친다."
  - ref: bonanno-game-theory
    loc: "2.4절 Relationship between backward induction and other solutions, Figure 2.9, p.76–77; Appendix 2.E, Exercise 2.9, p.87"
    checked: original
    note: "(1)은 Figure 2.9 의 'entry game' 과 나무가 같다. 출처의 이득은 정해진 수이고, 이 항목은 쓰이는 부등식만 가정한다. Exercise 2.9 는 두 회사가 생산량을 두 값씩 가운데에서 차례로 고르는 게임이고, (4)의 (iii)의 표도 생산량을 두 값씩 가운데에서 고르게 한 것이다."
  - ref: knight-game-theory-course
    loc: "Chapter 7 - Extensive form games and backwards induction, Content/Chapter_07-Extensive_form_games_and_backwards_induction.md:61–67; Stackelberg game, :131–165"
    checked: original
    note: "실수인 생산량을 차례로 고르는 게임을 뒤에서부터 푼다. (4)의 (iii)의 표는 같은 꼴의 이득 x(12 − x − y), y(12 − x − y)를 정수 몇 개에서 셈한 것이다. 줄 61–67 의 'ultimatum bargaining' 은 파는 사람이 값을 부르고 사는 사람이 받거나 거절하는 게임이고, 거절하면 둘 다 0 을 얻는다. (2)와 같은 종류이다."
  - ref: knight-game-theory-class-site
    loc: "Subgame Perfection, src/topics/subgame-perfection.md:61–74, 100–128; Subgame Perfection: worked solutions, src/solutions/subgame-perfection.md:98–136, 203–288"
    checked: original
    note: "Question 2 (b)는 들어올지 말지를 먼저 고르는 게임에서 순수 내시 균형 둘 가운데 하나만 부분게임 완전 균형임을 보이는 문제이고 (1)과 나무가 같다. Question 3 (c)의 지네 게임은 예시 '$m = 3$인 지네 게임' 과 끝마다의 이득이 모두 같고, 뒤에서부터 풀어 처음에 멈춘다는 것을 얻는다. Question 4 는 실수인 생산량을 차례로 고르는 게임에서 먼저 고르는 쪽의 이득을 동시에 고를 때와 견주며 (4)의 (ii)와 같은 물음이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[extensive-form-game|전개형 게임]]의 기호 $\mathcal{A}$, $\mathcal{A}(h)$, $H$, $E$, $c$, $u_i$와 처음 이력 $\varepsilon$, 이력의 앞부분을 그 항목의 뜻으로 쓴다. 전략 프로필 $s$와 $\hat{s}$, 결과 $\operatorname{out}(s, h)$는 [[strategies-in-extensive-form|전개형 게임의 전략과 결과]]의 것이다. 이 항목에서 전개형 게임의 "순수 내시 균형"은 전략형으로 옮긴 게임의 [[pure-nash-equilibrium|순수 내시 균형]]을 줄인 말이고, 부분게임 완전 균형은 [[subgame-perfect-equilibrium|부분게임 완전 균형]]의 것이다. 행동의 집합은 늘 $\mathcal{A} = \mathbb{Z}$이고 사람은 두 명이다. 아래의 게임 이름은 이렇게 정한 꼴에 붙인 이름이다.

1. (진입 저지 꼴) 이력은 $\varepsilon$, $\langle 1 \rangle$, $\langle 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 2, 2 \rangle$이고 $c(\varepsilon) = 1$, $c(\langle 2 \rangle) = 2$이며
   $$
   \begin{gathered}
   u_1(\langle 2, 1 \rangle) < u_1(\langle 1 \rangle), \\
   u_1(\langle 1 \rangle) < u_1(\langle 2, 2 \rangle), \\
   u_2(\langle 2, 1 \rangle) < u_2(\langle 2, 2 \rangle)
   \end{gathered}
   $$
   라 하자. $\hat{s}(\varepsilon) = p$, $\hat{s}(\langle 2 \rangle) = q$인 프로필을 $(p, q)$로 적으면, 순수 내시 균형은 정확히 $(1, 1)$과 $(2, 2)$이고 부분게임 완전 균형은 $(2, 2)$ 하나뿐이다.
2. (최후통첩 게임) $n$이 자연수라 하자. 사람 $1$이 $x \in \{0, \dots, n\}$을 고르면, 사람 $2$가 $1$(받는다)이나 $0$(거절한다)을 고른다. 곧 이력은 $\varepsilon$, $\langle x \rangle$, $\langle x, y \rangle$ $(0 \le x \le n,\ y \in \{0, 1\})$이고 $c(\varepsilon) = 1$, $c(\langle x \rangle) = 2$이다. 이득 $(u_1, u_2)$는 $\langle x, 1 \rangle$에서 $(n - x, x)$, $\langle x, 0 \rangle$에서 $(0, 0)$이다. $s$를 전략 프로필, $k = \hat{s}(\varepsilon)$이라 하자.
   - (i) $s$가 순수 내시 균형인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다. 첫째, $\hat{s}(\langle k \rangle) = 1$이고 $0 \le x < k$인 모든 정수 $x$에서 $\hat{s}(\langle x \rangle) = 0$이다. 둘째, $k = 0$이고 $0 \le x < n$인 모든 정수 $x$에서 $\hat{s}(\langle x \rangle) = 0$이다.
   - (ii) $s$가 부분게임 완전 균형인 것은 정확히, $1 \le x \le n$인 모든 정수 $x$에서 $\hat{s}(\langle x \rangle) = 1$이고 $(k, \hat{s}(\langle 0 \rangle))$이 $(0, 1)$이거나 $(1, 0)$이거나, $n = 1$이고 $(0, 0)$일 때이다. 따라서 부분게임 완전 균형은 $n \ge 2$이면 둘, $n = 1$이면 셋이다.
3. (지네 게임) $m$이 자연수라 하자. $0 \le k \le m$일 때 길이가 $k$이고 모든 자리의 값이 $2$인 기호열을 $h_k$라 하고, $0 \le k < m$에서 $e_k = h_k 1$, 그리고 $e_m = h_m$으로 두자. 이력은 $h_0, \dots, h_m$과 $e_0, \dots, e_{m-1}$이고, $0 \le k < m$에서 $c(h_k)$는 $k$가 짝수이면 $1$, 홀수이면 $2$이다. 끝 이력은 $e_0, \dots, e_m$이다. 행동 $1$을 "멈춘다", $2$를 "넘긴다"로 읽는다. $0 \le k < m$인 모든 정수 $k$에서
   $$
   u_{c(h_k)}(e_{k+1}) < u_{c(h_k)}(e_k)
   $$
   라 하자.
   - (i) 부분게임 완전 균형은 하나뿐이고, 그것은 $0 \le k < m$인 모든 $k$에서 $\hat{s}(h_k) = 1$인 프로필이다.
   - (ii) 모든 순수 내시 균형 $s$에서 $\operatorname{out}(s, \varepsilon) = e_0$이다.
   - (iii) $0 \le k \le m$인 모든 $k$에서 $(u_1(e_k), u_2(e_k))$를 $k$가 짝수이면 $(k + 2, k)$, 홀수이면 $(k, k + 2)$로 정하면 위의 부등식이 성립한다. 이때 $k \ge 2$이면 두 사람 모두 $e_k$에서의 이득이 $e_0$에서의 이득보다 크다.
4. (차례로 고르기) $m$, $n$이 자연수이고 $A$, $B$가 $m \times n$ [[matrix|행렬]], 그 $(i, k)$ 성분이 $a_{i,k}$, $b_{i,k}$라 하자. 사람 $1$이 행 $i$를 고르고, 그것을 안 뒤에 사람 $2$가 열 $k$를 고르는 전개형 게임을 생각하자. 이력은 $\varepsilon$, $\langle i \rangle$, $\langle i, k \rangle$이고 $c(\varepsilon) = 1$, $c(\langle i \rangle) = 2$이며 $u_1(\langle i, k \rangle) = a_{i,k}$, $u_2(\langle i, k \rangle) = b_{i,k}$이다. 행 $i$마다 $b_{i,1}, \dots, b_{i,n}$ 가운데 가장 큰 것이 한 자리에만 있다고 하고, 그 자리를 $\rho(i)$라 하자.
   - (i) $s$가 부분게임 완전 균형인 것은 정확히 모든 $i$에서 $\hat{s}(\langle i \rangle) = \rho(i)$이고, $p = \hat{s}(\varepsilon)$이라 하면 모든 $i$에서 $a_{i,\rho(i)} \le a_{p,\rho(p)}$일 때이다.
   - (ii) 모든 부분게임 완전 균형에서 사람 $1$의 이득은 $a_{1,\rho(1)}, \dots, a_{m,\rho(m)}$ 가운데 가장 큰 수이다. $(i_0, k_0)$이 행렬 $A$, $B$로 적은 게임([[strategic-form-game|전략형 게임]]의 (4))의 순수 내시 균형이면 $a_{i_0,k_0}$은 이 수 이하이다.
   - (iii) $A = \begin{pmatrix} 16 & 20 \\ 12 & 18 \end{pmatrix}$, $B = \begin{pmatrix} 16 & 15 \\ 8 & 9 \end{pmatrix}$일 때, 행렬 $A$, $B$로 적은 게임의 순수 내시 균형은 $(1, 1)$ 하나뿐이고 그 이득은 $(16, 16)$이다. 차례로 고르는 게임의 부분게임 완전 균형도 하나뿐이고 그 결과는 $\langle 2, 2 \rangle$, 이득은 $(18, 9)$이다.
:::

:::english
We use the symbols $\mathcal{A}$, $\mathcal{A}(h)$, $H$, $E$, $c$, $u_i$, the initial history $\varepsilon$, and prefixes of histories as in the entry on extensive form games. Strategy profiles $s$, the function $\hat{s}$, and the outcome $\operatorname{out}(s, h)$ are as in the entry on strategies and outcomes in extensive form games. In this entry a "pure Nash equilibrium" of an extensive form game means a pure Nash equilibrium of its strategic form, and subgame perfect equilibria are as in the entry on them. The set of actions is always $\mathcal{A} = \mathbb{Z}$ and there are two players. The names of the games below are names for the forms described here.

1. (Entry game form) Let the histories be $\varepsilon$, $\langle 1 \rangle$, $\langle 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 2, 2 \rangle$, let $c(\varepsilon) = 1$ and $c(\langle 2 \rangle) = 2$, and suppose
   $$
   \begin{gathered}
   u_1(\langle 2, 1 \rangle) < u_1(\langle 1 \rangle), \\
   u_1(\langle 1 \rangle) < u_1(\langle 2, 2 \rangle), \\
   u_2(\langle 2, 1 \rangle) < u_2(\langle 2, 2 \rangle) .
   \end{gathered}
   $$
   Write $(p, q)$ for the profile with $\hat{s}(\varepsilon) = p$ and $\hat{s}(\langle 2 \rangle) = q$. Then the pure Nash equilibria are exactly $(1, 1)$ and $(2, 2)$, and the only subgame perfect equilibrium is $(2, 2)$.
2. (Ultimatum game) Let $n$ be a natural number. Player $1$ chooses $x \in \{0, \dots, n\}$, and then player $2$ chooses $1$ (accept) or $0$ (reject). That is, the histories are $\varepsilon$, $\langle x \rangle$, $\langle x, y \rangle$ $(0 \le x \le n,\ y \in \{0, 1\})$, with $c(\varepsilon) = 1$ and $c(\langle x \rangle) = 2$. The payoffs $(u_1, u_2)$ are $(n - x, x)$ at $\langle x, 1 \rangle$ and $(0, 0)$ at $\langle x, 0 \rangle$. Let $s$ be a strategy profile and $k = \hat{s}(\varepsilon)$.
   - (i) The profile $s$ is a pure Nash equilibrium exactly when one of the following holds. First, $\hat{s}(\langle k \rangle) = 1$ and $\hat{s}(\langle x \rangle) = 0$ for every integer $x$ with $0 \le x < k$. Second, $k = 0$ and $\hat{s}(\langle x \rangle) = 0$ for every integer $x$ with $0 \le x < n$.
   - (ii) The profile $s$ is a subgame perfect equilibrium exactly when $\hat{s}(\langle x \rangle) = 1$ for every integer $x$ with $1 \le x \le n$ and $(k, \hat{s}(\langle 0 \rangle))$ is $(0, 1)$ or $(1, 0)$ or, when $n = 1$, $(0, 0)$. Hence there are two subgame perfect equilibria if $n \ge 2$ and three if $n = 1$.
3. (Centipede game) Let $m$ be a natural number. For $0 \le k \le m$ let $h_k$ be the string of length $k$ all of whose entries are $2$, let $e_k = h_k 1$ for $0 \le k < m$, and let $e_m = h_m$. The histories are $h_0, \dots, h_m$ and $e_0, \dots, e_{m-1}$, and for $0 \le k < m$ the player $c(h_k)$ is $1$ if $k$ is even and $2$ if $k$ is odd. The terminal histories are $e_0, \dots, e_m$. We read the action $1$ as "stop" and $2$ as "continue". Suppose that for every integer $k$ with $0 \le k < m$
   $$
   u_{c(h_k)}(e_{k+1}) < u_{c(h_k)}(e_k) .
   $$
   - (i) There is exactly one subgame perfect equilibrium, namely the profile with $\hat{s}(h_k) = 1$ for every $k$ with $0 \le k < m$.
   - (ii) Every pure Nash equilibrium $s$ satisfies $\operatorname{out}(s, \varepsilon) = e_0$.
   - (iii) If for every $k$ with $0 \le k \le m$ we let $(u_1(e_k), u_2(e_k))$ be $(k + 2, k)$ when $k$ is even and $(k, k + 2)$ when $k$ is odd, then the inequalities above hold. In this case, for $k \ge 2$ both players have a larger payoff at $e_k$ than at $e_0$.
4. (Choosing in turn) Let $m$, $n$ be natural numbers and let $A$, $B$ be $m \times n$ matrices with $(i, k)$ entries $a_{i,k}$, $b_{i,k}$. Consider the extensive form game in which player $1$ chooses a row $i$ and then player $2$, knowing it, chooses a column $k$. The histories are $\varepsilon$, $\langle i \rangle$, $\langle i, k \rangle$, with $c(\varepsilon) = 1$, $c(\langle i \rangle) = 2$, and $u_1(\langle i, k \rangle) = a_{i,k}$, $u_2(\langle i, k \rangle) = b_{i,k}$. Suppose that for each row $i$ the largest of $b_{i,1}, \dots, b_{i,n}$ occurs in only one place, and call that place $\rho(i)$.
   - (i) The profile $s$ is a subgame perfect equilibrium exactly when $\hat{s}(\langle i \rangle) = \rho(i)$ for every $i$ and, with $p = \hat{s}(\varepsilon)$, we have $a_{i,\rho(i)} \le a_{p,\rho(p)}$ for every $i$.
   - (ii) In every subgame perfect equilibrium the payoff of player $1$ is the largest of $a_{1,\rho(1)}, \dots, a_{m,\rho(m)}$. If $(i_0, k_0)$ is a pure Nash equilibrium of the game given by the matrices $A$, $B$, then $a_{i_0,k_0}$ is at most this number.
   - (iii) Let $A = \begin{pmatrix} 16 & 20 \\ 12 & 18 \end{pmatrix}$ and $B = \begin{pmatrix} 16 & 15 \\ 8 & 9 \end{pmatrix}$. The only pure Nash equilibrium of the game given by the matrices $A$, $B$ is $(1, 1)$, with payoffs $(16, 16)$. The game in which the choices are made in turn also has exactly one subgame perfect equilibrium; its outcome is $\langle 2, 2 \rangle$ and its payoffs are $(18, 9)$.
:::

## 직관

네 게임 모두 같은 방법으로 풉니다. 마지막에 고르는 사람이 무엇을 고를 때 이득이 가장 큰지를 먼저 정하고, 그것을 아는 것으로 두고 한 칸 앞으로 옵니다.

(1)의 이름은 이렇게 읽은 것입니다. 사람 $1$은 어떤 시장에 들어갈지($2$) 말지($1$)를 고르고, 사람 $2$는 들어온 사람 $1$과 다툴지($1$) 나눌지($2$)를 고릅니다. 다투면 둘 다 나눌 때보다 이득이 적습니다. 순수 내시 균형 $(1, 1)$은 "들어오면 다투겠다"를 적어 두어 사람 $1$이 들어오지 않는 프로필인데, 실제로 들어온 이력에서 보면 사람 $2$ 자신의 이득이 더 적은 행동입니다.

(2)에서는 거절하면 둘 다 $0$입니다. 순수 내시 균형으로는 나눌 수 있는 모든 방법이 나옵니다. "$k$보다 적으면 거절한다"를 적어 두면 $k$가 균형의 결과가 되기 때문입니다. 부분게임 완전 균형에서는 $1$ 이상을 거절하는 것이 사람 $2$ 자신의 이득을 줄이므로 그런 지시가 남지 않습니다. 남는 자유는 $0$을 받았을 때의 동점뿐입니다. $n = 1$일 때는 사람 $1$에게도 동점이 생겨 하나가 더 나옵니다.

(3)에서는 넘길수록 두 사람의 이득의 합이 커지는데도 맨 끝에서부터 "지금 멈추는 것이 한 번 넘긴 뒤 상대가 멈추는 것보다 낫다"가 거슬러 올라옵니다. 모든 부등식이 이웃한 두 끝 이력만 견준다는 점에 주의하세요. (iii)에서 $m \ge 2$일 때 $e_0$과 $e_2$를 견주면 두 사람 모두 $e_2$에서의 이득이 더 큽니다.

이 결론들은 이득 함수와 정의에서 나온 것이고, 사람들이 이런 상황에서 실제로 무엇을 고르는지에 대한 주장이 아닙니다.

(4)는 먼저 고르는 것이 어떤 뜻에서 유리한지를 말합니다. 사람 $2$의 답이 행마다 하나로 정해지면, 사람 $1$은 행을 고르는 것으로 $(i, \rho(i))$ 가운데 하나를 고르는 셈입니다. 동시에 고르는 게임의 순수 내시 균형도 그 가운데 하나이므로 그보다 적게 얻지 않습니다. (iii)에서는 동시에 고를 때 강하게 지배되는 행을 먼저 골라 이득이 늘어납니다.

## 증명

:::idea
부분게임 완전 균형은 [[backward-induction|역진 귀납]]의 (2)의 (i)로 구한다. 뒤의 이력에서 $M_s(h)$를 먼저 구하고 앞으로 온다. 순수 내시 균형은 한 사람이 바꾸었을 때 이르는 끝 이력을 직접 견준다.
:::

:::hint
(2)의 (i)에서 $s$가 순수 내시 균형이면, 사람 $1$이 바꾸어 얻을 수 있는 이득은 받아들여지는 $x$에서의 $n - x$와 거절되는 $x$에서의 $0$뿐입니다. $\langle k \rangle$에서 받는 경우와 거절하는 경우를 나누어 보세요.
:::

:::hint
(3)의 (ii)에서 결과가 $k \ge 1$인 $e_k$라면, $h_{k-1}$에서 고른 사람이 거기서 멈추었을 때와 견주어 보세요.
:::

:::proof
$M_s(h)$는 역진 귀납의 것이고, $s$가 부분게임 완전 균형인 것은 정확히 모든 $h \in H - E$에서 $\hat{s}(h) \in M_s(h)$일 때라는 것(같은 항목의 (2)의 (i))을 쓴다. 네 게임이 모두 전개형 게임의 자료의 조건을 만족하는 것은 적힌 이력의 앞부분이 모두 적힌 이력이기 때문이다.

**(1)** 결과는 $(1, 1)$과 $(1, 2)$에서 $\langle 1 \rangle$, $(2, 1)$에서 $\langle 2, 1 \rangle$, $(2, 2)$에서 $\langle 2, 2 \rangle$이다. $(1, 1)$에서 사람 $1$이 바꾸면 이득이 $u_1(\langle 1 \rangle)$에서 더 작은 $u_1(\langle 2, 1 \rangle)$이 되고, 사람 $2$가 바꾸면 결과가 그대로이다. $(2, 2)$에서 사람 $1$이 바꾸면 $u_1(\langle 2, 2 \rangle)$에서 더 작은 $u_1(\langle 1 \rangle)$이, 사람 $2$가 바꾸면 $u_2(\langle 2, 2 \rangle)$에서 더 작은 $u_2(\langle 2, 1 \rangle)$이 된다. $(1, 2)$에서는 사람 $1$이, $(2, 1)$에서는 사람 $2$가 바꾸어 결과가 $\langle 2, 2 \rangle$가 되면서 이득이 커진다. 따라서 순수 내시 균형은 $(1, 1)$과 $(2, 2)$이다. 모든 $s$에서 $M_s(\langle 2 \rangle) = \{2\}$이고, $\hat{s}(\langle 2 \rangle) = 2$이면 $M_s(\varepsilon) = \{2\}$이다. 따라서 부분게임 완전 균형은 $(2, 2)$ 하나이다.

**(2)** (i) 사람 $2$가 전략을 바꾸어 얻는 결과는 $\langle k, 0 \rangle$과 $\langle k, 1 \rangle$이고 그 이득은 $0$과 $k$이다. 사람 $1$이 $x$로 바꾸면 이득은 $\hat{s}(\langle x \rangle) = 1$일 때 $n - x$, $0$일 때 $0$이다.

$\hat{s}(\langle k \rangle) = 1$이라 하자. 사람 $2$의 이득은 $k \ge 0$이므로 바꾸어 커지지 않는다. 사람 $1$의 이득은 $n - k \ge 0$이고, 거절되는 $x$로 바꾸어서는 커지지 않으며, 받아들여지는 $x$로 바꾸어 커지는 것은 정확히 $x < k$일 때이다. 따라서 $s$가 순수 내시 균형인 것은 정확히 $x < k$인 $x$가 모두 거절될 때이다. 이 경우 둘째 조건은 성립하지 않는다. $k = 0$이면 $0 < n$이므로 둘째 조건이 $\hat{s}(\langle 0 \rangle) = 0$을 요구하기 때문이다.

$\hat{s}(\langle k \rangle) = 0$이라 하자. 첫째 조건은 성립하지 않는다. 두 사람의 이득은 $0$이다. 사람 $2$가 바꾸어 커지지 않는 것은 정확히 $k = 0$일 때이고, 사람 $1$이 바꾸어 커지지 않는 것은 정확히 받아들여지는 모든 $x$에서 $n - x \le 0$, 곧 $x = n$일 때이다. 이것은 둘째 조건이다.

(ii) $x \ge 1$이면 이력 $\langle x \rangle$에서 사람 $2$의 이득은 $1$을 고를 때 $x > 0$, $0$을 고를 때 $0$이므로 $M_s(\langle x \rangle) = \{1\}$이고, $M_s(\langle 0 \rangle) = \{0, 1\}$이다. 이제 $1 \le x \le n$에서 $\hat{s}(\langle x \rangle) = 1$이라 하고 $M_s(\varepsilon)$을 구하자. $x \ge 1$을 고를 때 사람 $1$의 이득은 $n - x$이고, 그 가운데 가장 큰 것은 $x = 1$에서의 $n - 1$뿐이다. $\hat{s}(\langle 0 \rangle) = 1$이면 $x = 0$에서 이득이 $n > n - 1$이므로 $M_s(\varepsilon) = \{0\}$이다. $\hat{s}(\langle 0 \rangle) = 0$이면 $x = 0$에서 이득이 $0$이므로, $n \ge 2$일 때 $M_s(\varepsilon) = \{1\}$, $n = 1$일 때 $M_s(\varepsilon) = \{0, 1\}$이다. 이것이 적힌 목록이다.

**(3)** (i) $s$가 부분게임 완전 균형이라 하고, $0 \le k < m$인 모든 $k$에서 $\hat{s}(h_k) = 1$임을 $m - k$에 대한 강한 귀납법으로 보이자. $j = c(h_k)$라 하자. $h_k$에서 $1$을 고르면 결과가 $e_k$이다. $2$를 고르면 $h_{k+1}$로 가고, $k + 1 = m$이면 $h_m = e_m$이 끝 이력이며 $k + 1 < m$이면 귀납 가정에 의해 $\hat{s}(h_{k+1}) = 1$이므로, 어느 경우에나 결과가 $e_{k+1}$이다. $u_j(e_{k+1}) < u_j(e_k)$이므로 $M_s(h_k) = \{1\}$이다. 따라서 부분게임 완전 균형은 많아야 하나이고, 역진 귀납의 (1)에 의해 하나 있다.

(ii) $s$가 순수 내시 균형이고 결과가 $e_k$라 하자. $k \ge 1$이라 가정하고 $j = c(h_{k-1})$이라 하자. $e_k$는 $h_{k-1}2 = h_k$를 앞부분으로 가지므로 $\varepsilon$에서 $s$대로 고르면 $h_{k-1}$을 지난다. 사람 $j$가 $h_{k-1}$에서의 행동만 $1$로 바꾸면 $h_{k-1}$의 진앞부분에서 고르는 행동은 그대로이므로 결과는 $h_{k-1}1 = e_{k-1}$이 된다. $u_j(e_k) < u_j(e_{k-1})$이므로 $s$가 순수 내시 균형이라는 데 어긋난다. 따라서 $k = 0$이다.

(iii) $0 \le k < m$이면 $u_{c(h_k)}(e_k) = k + 2$이다. $k + 1$의 짝홀은 $k$와 반대이므로 $u_{c(h_k)}(e_{k+1}) = k + 1 < k + 2$이다. $e_0$에서의 이득은 $(2, 0)$이고 $e_2$에서의 이득은 $(4, 2)$이며, $k \ge 3$이면 $e_k$에서 두 사람의 이득은 모두 $3$ 이상이다.

**(4)** (i) $M_s(\langle i \rangle)$은 $b_{i,k}$가 가장 큰 $k$ 전체의 집합이므로 $\{\rho(i)\}$이다. 모든 $i$에서 $\hat{s}(\langle i \rangle) = \rho(i)$이면 $\operatorname{out}(s, \langle i \rangle) = \langle i, \rho(i) \rangle$이므로, $M_s(\varepsilon)$은 $a_{i,\rho(i)}$가 가장 큰 $i$ 전체의 집합이다.

(ii) 첫 문장은 (i)에서 나온다. $(i_0, k_0)$이 순수 내시 균형이면 모든 $k$에서 $b_{i_0,k} \le b_{i_0,k_0}$이므로 $k_0 = \rho(i_0)$이다. 따라서 $a_{i_0,k_0} = a_{i_0,\rho(i_0)}$은 그 가운데 가장 큰 수 이하이다.

(iii) $12 < 16$, $18 < 20$이므로 사람 $1$에게 전략 $1$이 전략 $2$를 [[dominated-strategy|강하게 지배한다]]. 그래서 순수 내시 균형에서 사람 $1$은 $1$을 고르고, $15 < 16$이므로 사람 $2$는 $1$을 고른다. $(1, 1)$에서 사람 $1$이 바꾸면 이득이 $16$에서 $12$가, 사람 $2$가 바꾸면 $16$에서 $15$가 되므로 $(1, 1)$은 순수 내시 균형이다. 또 $\rho(1) = 1$, $\rho(2) = 2$이고 $a_{1,1} = 16 < 18 = a_{2,2}$이므로 (i)에 의해 부분게임 완전 균형은 $\hat{s}(\varepsilon) = 2$, $\hat{s}(\langle 1 \rangle) = 1$, $\hat{s}(\langle 2 \rangle) = 2$인 것 하나이다. 그 결과는 $\langle 2, 2 \rangle$, 이득은 $(18, 9)$이다.
:::

## 예시와 반례

:::example[생산량으로 읽기]
(4)의 (iii)의 표는 두 사람이 같은 물건을 만드는 상황에서 나옵니다. 만든 양이 $x$, $y$이면 하나의 값이 $12 - x - y$이고, 이득은 $x(12 - x - y)$와 $y(12 - x - y)$라 합시다. 사람 $1$은 $x = 4$(행 $1$)나 $x = 6$(행 $2$), 사람 $2$는 $y = 4$(열 $1$)나 $y = 3$(열 $2$)을 고릅니다. 예를 들어 $x = 6$, $y = 3$이면 하나의 값이 $3$이고 이득은 $18$과 $9$입니다. 먼저 고르는 사람 $1$이 많이 만드는 쪽을 고르면, 사람 $2$는 적게 만들 때 이득이 더 큽니다.
:::

:::example[$m = 3$인 지네 게임]
(3)의 (iii)에서 $m = 3$이면 끝 이력의 이득은 차례로 $e_0$에서 $(2, 0)$, $e_1$에서 $(1, 3)$, $e_2$에서 $(4, 2)$, $e_3$에서 $(3, 5)$입니다. $h_2$에서 고르는 사람 $1$은 $4$와 $3$을, $h_1$에서 고르는 사람 $2$는 $3$과 $2$를, $h_0$에서 고르는 사람 $1$은 $2$와 $1$을 견줍니다. 모두 멈추는 쪽이 큽니다. 결과 $e_0$의 이득은 $(2, 0)$이고 $e_3$의 이득은 $(3, 5)$입니다.
:::

:::counterexample[먼저 고르는 쪽의 이득이 상대보다 적은 게임]
$A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$, $B = -A$라 합시다. $\rho(1) = 2$, $\rho(2) = 1$이고, 사람 $1$이 어느 행을 골라도 부분게임 완전 균형의 이득은 $(-1, 1)$입니다. (4)의 (ii)는 동시에 고르는 게임의 순수 내시 균형과 견주는 것이고, 이 행렬로 적은 게임에는 순수 내시 균형이 없어 견줄 것이 없습니다.
:::

:::counterexample[행마다 가장 큰 자리가 하나라는 가정을 뺀 경우]
$A = \begin{pmatrix} 2 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \end{pmatrix}$라 합시다. 행이 하나이고 사람 $2$에게는 두 열이 동점입니다. $(1, 1)$은 순수 내시 균형이고 사람 $1$의 이득은 $2$입니다. 그런데 차례로 고르는 게임에서 사람 $2$가 열 $2$를 고르는 프로필도 부분게임 완전 균형이고, 그때 사람 $1$의 이득은 $0$입니다. 그래서 (4)의 (ii)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[$n = 3$인 최후통첩 게임에서 결과가 $\langle 3, 1 \rangle$인 순수 내시 균형이 있습니까?]
있습니다. $\hat{s}(\varepsilon) = 3$이고 사람 $2$가 $0$, $1$, $2$를 거절하고 $3$을 받는 프로필입니다. (2)의 (i)의 첫째 조건을 $k = 3$으로 만족합니다. 이득은 $(0, 3)$입니다. 사람 $1$이 다른 것을 고르면 거절되어 역시 $0$입니다. 이력 $\langle 1 \rangle$에서 거절하는 것이 $M_s(\langle 1 \rangle) = \{1\}$과 어긋나므로 부분게임 완전 균형은 아닙니다.
:::

:::check[지네 게임의 부분게임 완전 균형이 하나뿐이라는 것을 역진 귀납의 (3)으로 바로 얻을 수 있습니까?]
(3)의 부등식만으로는 그럴 수 없습니다. 역진 귀납의 (3)은 $h_k$에서 고르는 사람의 이득이 $h_k$를 앞부분으로 갖는 끝 이력 위에서 모두 다르다는 것을 가정합니다. (3)의 부등식은 이웃한 두 끝 이력만 견주므로 $u_1(e_0) = u_1(e_2)$일 수도 있습니다. 그래도 귀납으로 뒤를 먼저 정하고 나면 실제로 견주는 것은 이웃한 두 끝 이력뿐이어서 하나로 정해집니다. (iii)의 이득은 사람마다 모두 다른 수이므로 거기에는 바로 쓸 수 있습니다.
:::
