---
title: 전개형 게임
title_en: Extensive Form Games
aliases: [전개형 게임, 이력, 끝 이력, 부분게임, 완전 정보 게임, extensive form game, game with perfect information, history, terminal history, subgame, game tree]
kind: definition
field: game-theory
msc: ["91A18"]
level: undergrad
summary: 여러 사람이 차례대로 하나씩 고르고 앞의 선택을 모두 아는 유한한 게임을, 지금까지 고른 행동을 적은 기호열인 이력으로 정의한다. 모든 이력이 끝 이력으로 이어진다는 것, 이력을 위치로 보면 번갈아 두는 유한한 게임이 된다는 것, 이력마다 부분게임이 정해진다는 것, 게임이 첫 차례와 첫 행동 뒤의 부분게임들로 정해진다는 것을 증명한다.
requires: [injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, disjoint-union-count, string-of-symbols, finite-position-game]
sources:
  - ref: apt-simon-extensive-games
    loc: "4 Extensive games, p.9–10; 5.1 Definition and examples, p.15"
    checked: original
    note: "출처는 뿌리가 있는 나무 위에서 전개형 게임을 정의한다. 꼭짓점의 집합과 뿌리, 잎이 아닌 꼭짓점에서 사람으로 가는 'turn function', 잎마다의 실수 'outcome functions' 가 자료이고, 나무가 유한할 때 게임이 유한하다고 한다(p.10). 이 항목은 꼭짓점 대신 뿌리에서 거기까지의 행동을 적은 기호열을 쓴다. (2)의 마지막 문장이 나무에서 뿌리로부터의 길이 하나라는 것에 해당한다. 부분게임은 p.15 에서 잎이 아닌 꼭짓점마다 정의하고, 이 항목은 끝 이력에서도 정의한다. 부분게임에 차례가 한 번도 오지 않는 사람이 있을 수 있지만 그대로 사람으로 둔다는 말이 p.15–16 에 있다. 확인 질문 '부분게임에서 한 번도 두지 않는 사람은 어떻게 합니까?' 가 같은 내용이다."
  - ref: bonanno-game-theory
    loc: "2.1절 Trees, frames and games, Definition 2.1, p.65, Definition 2.2, p.67; 3.3절 Subgames, Definition 3.3, p.116"
    checked: original
    note: "Definition 2.1 은 유한한 나무, 사람, 행동, 결과로 틀을 정하고 Definition 2.2 가 결과에 대한 사람마다의 순위를 더해 게임이라 한다. 한 꼭짓점에서 나가는 서로 다른 변에는 서로 다른 행동을 적는다는 조건이 Definition 2.1 에 있고, 이력으로 적으면 이 조건은 저절로 성립한다. Definition 3.3 의 'proper subgame' 은 뿌리가 아닌 꼭짓점에서 시작하는 것이고 앞의 선택을 다 알지 못하는 게임까지 다룬다. 이 항목의 부분게임은 처음 이력에서 시작하는 것, 곧 게임 전체도 포함한다."
  - ref: knight-game-theory-course
    loc: "Chapter 7 - Extensive form games and backwards induction, Extensive form games, Content/Chapter_07-Extensive_form_games_and_backwards_induction.md:25–59"
    checked: original
    note: "나무가 갖추어야 할 성질을 번호로 적는다. 처음 꼭짓점이 하나이고 다른 꼭짓점의 바로 앞 꼭짓점이 하나라는 것과, 한 꼭짓점에서 나가는 변의 이름이 서로 다르다는 것이 1–3번이다. 출처는 앞의 선택을 다 알지 못하는 게임과 행동이 무한히 많은 게임도 다룬다."
  - ref: knight-game-theory-course
    loc: "Chapter 8 - Subgame Perfection, Definition of a subgame, Content/Chapter_08-Subgame_Perfection.md:59–79"
    checked: original
    note: "어느 꼭짓점이 'initiate a subgame' 인지를 정보집합으로 정의하고 그림 셋으로 보인다. 앞의 선택을 모두 아는 게임에서는 모든 꼭짓점이 그런 꼭짓점이고, 이력마다 부분게임을 두는 이 항목의 정의가 이 경우에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathcal{A}$가 집합이라 하자. $\mathcal{A}$ 위의 기호열 전체의 집합 $\mathcal{A}^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, 이어 붙이기, 앞부분, 진앞부분, $t|_k$는 [[string-of-symbols|기호열]]의 것이다. $h, t \in \mathcal{A}^*$이고 $a \in \mathcal{A}$일 때 $h \frown t$를 $ht$로, $h \frown \langle a \rangle$를 $ha$로 줄여 쓴다.

**자료.** $N$이 자연수이고 $I = \{1, \dots, N\}$이라 하자. $H \subseteq \mathcal{A}^*$가 [[finite-set|유한집합]]이고 $\varepsilon \in H$이며, $H$의 원소의 앞부분은 모두 $H$의 원소라 하자. $h \in H$에 대하여
$$
\begin{aligned}
\mathcal{A}(h) &= \{a \in \mathcal{A} : ha \in H\}, \\
E &= \{h \in H : \mathcal{A}(h) = \emptyset\}
\end{aligned}
$$
으로 두자. 함수 $c : H - E \to I$와, $i \in I$마다 함수 $u_i : E \to \mathbb{R}$가 정해져 있을 때, $\mathcal{A}$, $H$, $N$, $c$, $u_1, \dots, u_N$을 함께 $N$명의 **전개형 게임**(extensive form game)이라 한다.

- $\mathcal{A}$의 원소를 **행동**(action)이라 하고, $\mathcal{A}(h)$의 원소를 $h$에서 **고를 수 있는 행동**이라 한다.
- $H$의 원소를 **이력**(history), $E$의 원소를 **끝 이력**(terminal history)이라 하고, $\varepsilon$을 **처음 이력**이라 한다.
- $I$의 원소를 **사람**이라 하고, $c$를 **차례 함수**라 한다. $c(h) = i$이면 이력 $h$에서는 사람 $i$가 고른다.
- $u_i(e)$를 끝 이력 $e$에서 사람 $i$의 **이득**이라 한다.

이 강의에서 전개형 게임은 늘 이렇게 이력이 유한 개이고, 고르는 사람이 그때의 이력을 하나로 아는 것이다. $\mathcal{A}$는 무한집합이어도 된다. 한 번도 고르지 않는 사람이 있어도 된다.

다음이 성립한다. 전개형 게임 하나를 위의 기호로 쓴다.

1. (끝 이력) $h \in H$이면 $he \in E$인 $e \in \mathcal{A}^*$가 있다. 특히 $E \ne \emptyset$이다. $h$가 끝 이력인 것은 정확히 $h$를 진앞부분으로 갖는 이력이 없을 때이다. 모든 $\mathcal{A}(h)$는 유한집합이다.
2. (위치로 보기) $h \in H$에 $\operatorname{Opt}(h) = \{ha : a \in \mathcal{A}(h)\}$를 대응시키면 $(H, \operatorname{Opt})$는 [[finite-position-game|번갈아 두는 유한한 게임]]이고, 그 끝 위치 전체의 집합은 $E$이다. $L$이 이력의 길이 가운데 가장 큰 것이면 $h$를 $L - \operatorname{len}(h)$로 보내는 함수가 그 높이 함수이다. $a$를 $ha$로 보내는 함수 $\mathcal{A}(h) \to \operatorname{Opt}(h)$는 [[injective-surjective-bijective|전단사]]이다. $h$에서 갈 수 있는 위치는 정확히 $h$를 앞부분으로 갖는 이력이고, 그런 이력 $g$마다 $h$에서 $g$로 가는 수순은
   $$
   g|_{\operatorname{len}(h)},\ g|_{\operatorname{len}(h)+1},\ \dots,\ g|_{\operatorname{len}(g)}
   $$
   하나뿐이다.
3. (부분게임) $h \in H$라 하자. $H^h = \{t \in \mathcal{A}^* : ht \in H\}$로 두면 $H^h$는 자료의 조건을 만족하고, $t \in H^h$에서 고를 수 있는 행동의 집합은 $\mathcal{A}(ht)$이며, 끝 이력 전체의 집합은 $E^h = \{t \in \mathcal{A}^* : ht \in E\}$이다. 따라서 $c^h(t) = c(ht)$, $u_i^h(t) = u_i(ht)$로 정한 함수 $c^h : H^h - E^h \to I$, $u_i^h : E^h \to \mathbb{R}$와 함께 전개형 게임이 된다. 이것을 **$h$에서 시작하는 부분게임**(subgame)이라 한다. $\varepsilon$에서 시작하는 부분게임은 처음 게임이고, $h \in E$이면 $H^h = \{\varepsilon\}$이다. $t \in H^h$이면, $h$에서 시작하는 부분게임의 $t$에서 시작하는 부분게임은 처음 게임의 $ht$에서 시작하는 부분게임이다.
4. (첫 행동으로 나누기) $B \subseteq \mathcal{A}$가 공집합이 아닌 유한집합이고 $j \in I$이며, $a \in B$마다 행동의 집합이 $\mathcal{A}$이고 사람이 $N$명인 전개형 게임 $\Gamma_a$가 정해져 있다고 하자. 그러면 $\mathcal{A}(\varepsilon) = B$이고 $c(\varepsilon) = j$이며, 모든 $a \in B$에서 $\langle a \rangle$에서 시작하는 부분게임이 $\Gamma_a$인 전개형 게임이 정확히 하나 있다.
:::

:::english
Let $\mathcal{A}$ be a set. The set $\mathcal{A}^*$ of all strings over $\mathcal{A}$, the length $\operatorname{len}$, the empty string $\varepsilon$, concatenation, prefixes, proper prefixes, and $t|_k$ are as in the entry on strings. For $h, t \in \mathcal{A}^*$ and $a \in \mathcal{A}$ we abbreviate $h \frown t$ to $ht$ and $h \frown \langle a \rangle$ to $ha$.

**Data.** Let $N$ be a natural number and $I = \{1, \dots, N\}$. Let $H \subseteq \mathcal{A}^*$ be a finite set such that $\varepsilon \in H$ and every prefix of an element of $H$ is an element of $H$. For $h \in H$ put
$$
\begin{aligned}
\mathcal{A}(h) &= \{a \in \mathcal{A} : ha \in H\}, \\
E &= \{h \in H : \mathcal{A}(h) = \emptyset\} .
\end{aligned}
$$
If a function $c : H - E \to I$ and, for each $i \in I$, a function $u_i : E \to \mathbb{R}$ are given, then $\mathcal{A}$, $H$, $N$, $c$, $u_1, \dots, u_N$ together are called an **extensive form game** with $N$ players.

- The elements of $\mathcal{A}$ are called **actions**, and the elements of $\mathcal{A}(h)$ are the actions **available** at $h$.
- The elements of $H$ are called **histories**, the elements of $E$ **terminal histories**, and $\varepsilon$ the **initial history**.
- The elements of $I$ are called **players**, and $c$ the **turn function**. If $c(h) = i$, then player $i$ chooses at the history $h$.
- We call $u_i(e)$ the **payoff** of player $i$ at the terminal history $e$.

In this course an extensive form game always has finitely many histories, and the player who chooses knows exactly which history has occurred. The set $\mathcal{A}$ may be infinite. There may be players who never choose.

The following hold. We write one extensive form game in the notation above.

1. (Terminal histories) If $h \in H$, then there is $e \in \mathcal{A}^*$ with $he \in E$. In particular $E \ne \emptyset$. A history $h$ is terminal exactly when no history has $h$ as a proper prefix. Every $\mathcal{A}(h)$ is finite.
2. (Histories as positions) Assign to $h \in H$ the set $\operatorname{Opt}(h) = \{ha : a \in \mathcal{A}(h)\}$. Then $(H, \operatorname{Opt})$ is a finite game with alternating moves, and its set of terminal positions is $E$. If $L$ is the largest length of a history, then the function taking $h$ to $L - \operatorname{len}(h)$ is a height function. The function $\mathcal{A}(h) \to \operatorname{Opt}(h)$ taking $a$ to $ha$ is a bijection. The positions reachable from $h$ are exactly the histories having $h$ as a prefix, and for each such history $g$ the only play from $h$ to $g$ is
   $$
   g|_{\operatorname{len}(h)},\ g|_{\operatorname{len}(h)+1},\ \dots,\ g|_{\operatorname{len}(g)} .
   $$
3. (Subgames) Let $h \in H$. Put $H^h = \{t \in \mathcal{A}^* : ht \in H\}$. Then $H^h$ satisfies the conditions on the data, the set of actions available at $t \in H^h$ is $\mathcal{A}(ht)$, and the set of terminal histories is $E^h = \{t \in \mathcal{A}^* : ht \in E\}$. Hence, with the functions $c^h : H^h - E^h \to I$ and $u_i^h : E^h \to \mathbb{R}$ given by $c^h(t) = c(ht)$ and $u_i^h(t) = u_i(ht)$, it is an extensive form game. We call it the **subgame** starting at $h$. The subgame starting at $\varepsilon$ is the original game, and if $h \in E$, then $H^h = \{\varepsilon\}$. If $t \in H^h$, then the subgame starting at $t$ of the subgame starting at $h$ is the subgame of the original game starting at $ht$.
4. (Splitting by the first action) Let $B \subseteq \mathcal{A}$ be a nonempty finite set, let $j \in I$, and for each $a \in B$ let $\Gamma_a$ be an extensive form game with action set $\mathcal{A}$ and $N$ players. Then there is exactly one extensive form game with $\mathcal{A}(\varepsilon) = B$ and $c(\varepsilon) = j$ such that for every $a \in B$ the subgame starting at $\langle a \rangle$ is $\Gamma_a$.
:::

## 직관

전략형 게임에는 누가 먼저 고르는지가 적혀 있지 않습니다. 전개형 게임은 차례를 적는 틀입니다. 지금까지 무엇이 차례로 골라졌는지를 한 줄로 늘어놓은 것이 이력이고, 아직 아무도 고르지 않은 상태가 빈 기호열 $\varepsilon$입니다. 이력 $h$에서 사람 $c(h)$가 행동 $a$를 고르면 이력은 $ha$가 됩니다. 더 고를 것이 없는 이력에 닿으면 끝나고, 거기에 적힌 이득을 저마다 얻습니다.

그림으로는 나무를 떠올리면 됩니다. $\varepsilon$이 뿌리이고, 이력마다 꼭짓점이 하나, 고를 수 있는 행동마다 아래로 가는 가지가 하나 있습니다. 앞부분에 대한 조건은 어떤 이력에 닿으려면 그 도중도 모두 이력이어야 한다는 말입니다. (2)의 마지막 문장은 한 꼭짓점에 닿는 길이 하나뿐이라는 나무의 성질입니다.

이력을 위치로 보면 앞에서 다룬 번갈아 두는 유한한 게임이 됩니다. 그래서 위치에 대한 귀납과 재귀를 그대로 쓸 수 있습니다. 거기서는 끝 위치에서 출발해 한 걸음씩 앞으로 거슬러 올라갔고, 여기서는 끝 이력에서 출발해 처음 이력으로 거슬러 올라갑니다.

부분게임은 이력 $h$까지 온 뒤에 남은 부분을 그 자체로 하나의 게임으로 본 것입니다. $h$ 앞에 있던 일은 잊고 이력을 $h$ 뒤부터 다시 적습니다. (4)는 게임이 "첫 사람이 고를 수 있는 것들, 그리고 하나를 고른 뒤에 남는 게임들"로 모두 정해진다는 말입니다.

## 증명

**(1)의 증명.** $h$를 앞부분으로 갖는 이력 전체의 집합 $G$는 $h$를 원소로 갖고 $H$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $\operatorname{len}$에 의한 $G$의 상은 [[image-of-finite-set|유한집합의 상]]의 1에 의해 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 최댓값을 갖는다. 길이가 가장 큰 $g \in G$를 잡자. $a \in \mathcal{A}(g)$가 있다면 $ga$는 $h$를 앞부분으로 갖고 길이가 $\operatorname{len}(g) + 1$인 이력이므로 모순이다. 따라서 $g \in E$이고, $g = he$인 $e$가 있다.

$h \notin E$이면 $a \in \mathcal{A}(h)$가 있고 $h$는 이력 $ha$의 진앞부분이다. 거꾸로 $h$가 이력 $g$의 진앞부분이면 $g = hu$, $u \ne \varepsilon$이고, 기호열의 (4)의 (ii)에 의해 $u = \langle a \rangle \frown u''$인 $a \in \mathcal{A}$와 $u'' \in \mathcal{A}^*$가 있다. $ha$는 $g$의 앞부분이므로 $ha \in H$이고 $h \notin E$이다.

$n = \operatorname{len}(h)$라 하자. $\mathcal{A}(h)$의 원소 $a$는 $H$의 원소 $g = ha$의 $n + 1$에서의 값이다. 따라서 $\mathcal{A}(h)$는 $h$를 앞부분으로 갖고 길이가 $n + 1$인 이력 전체의 유한집합에서 $g$를 $g(n + 1)$로 보내는 함수의 치역이므로 유한집합이다.

**(2)의 증명.** $a$를 $ha$로 보내는 함수는 $\operatorname{Opt}(h)$를 정한 방법에 의해 전사이고, 기호열의 (4)의 (i)의 유일성에 의해 단사이다. $\operatorname{Opt}(h)$는 $H$의 부분집합이므로 유한집합이고, 공집합인 것은 정확히 $\mathcal{A}(h) = \emptyset$일 때이다. $L$은 (1)의 증명과 같은 까닭으로 있다. 모든 이력에서 $L - \operatorname{len}(h) \ge 0$이고 $\operatorname{len}(ha) = \operatorname{len}(h) + 1$이므로, 적힌 함수는 높이 함수이다.

$h = x_0, x_1, \dots, x_n = g$가 수순이라 하자. $k < n$이면 $x_{k+1} = x_k a$인 $a$가 있으므로 $\operatorname{len}(x_{k+1}) = \operatorname{len}(x_k) + 1$이고 $x_k$는 $x_{k+1}$의 앞부분이다. 따라서 $x_k$는 $g$의 앞부분이고 길이가 $\operatorname{len}(h) + k$이다. 기호열의 (5)의 (i)에 의해 $x_k = g|_{\operatorname{len}(h) + k}$이고, $n = \operatorname{len}(g) - \operatorname{len}(h)$이다. 곧 $h$는 $g$의 앞부분이고 수순은 적힌 것뿐이다. 거꾸로 이력 $g$가 $h$를 앞부분으로 가지면, $\operatorname{len}(h) \le k < \operatorname{len}(g)$일 때 $g|_k$와 $g|_{k+1}$은 $g$의 앞부분이므로 이력이고 $g|_{k+1} = g|_k \frown \langle g(k + 1) \rangle$이므로, 적힌 열은 $h$에서 $g$로 가는 수순이다.

**(3)의 증명.** $t$를 $ht$로 보내는 함수는 기호열의 (3)의 (iv)에 의해 단사이고, $H^h$는 이 함수로 $H$의 부분집합과 전단사로 대응하므로 유한집합이다. $h\varepsilon = h \in H$이므로 $\varepsilon \in H^h$이다. $s$가 $t \in H^h$의 앞부분이면 $hs$는 $ht$의 앞부분이므로 $hs \in H$이고 $s \in H^h$이다. $h(ta) = (ht)a$이므로 $ta \in H^h$인 것은 정확히 $a \in \mathcal{A}(ht)$일 때이다. 따라서 $t \in H^h$가 끝 이력인 것은 정확히 $\mathcal{A}(ht) = \emptyset$, 곧 $ht \in E$일 때이고, $c^h$와 $u_i^h$는 적힌 정의역에서 정해진다.

$\varepsilon t = t$이므로 $\varepsilon$에서 시작하는 부분게임은 처음 게임이다. $h \in E$이면 (1)에 의해 $h$를 진앞부분으로 갖는 이력이 없으므로 $H^h = \{\varepsilon\}$이다. $t \in H^h$이고 $r \in \mathcal{A}^*$이면 $tr \in H^h$인 것은 정확히 $htr \in H$일 때이다. 차례와 이득도 두 게임에서 $c(htr)$, $u_i(htr)$이다.

**(4)의 증명.** $\Gamma_a$의 이력, 끝 이력의 집합을 $H_a$, $E_a$, 차례 함수와 이득을 $c_a$, $u_{a,i}$라 하자. 그런 게임이 있다면 그 이력은 $\varepsilon$이거나, 기호열의 (4)의 (ii)에 의해 첫 기호 $a$와 나머지 $t$로 $\langle a \rangle \frown t$ 꼴로 하나로 적히고, $\langle a \rangle$가 이력이므로 $a \in B$, 부분게임이 $\Gamma_a$이므로 $t \in H_a$이다. 따라서
$$
H = \{\varepsilon\} \cup \bigcup_{a \in B} \{\langle a \rangle \frown t : t \in H_a\}
$$
일 수밖에 없다. $c$는 $\varepsilon$에서 $j$, $\langle a \rangle \frown t$에서 $c_a(t)$이고, $u_i$는 $\langle a \rangle \frown t$에서 $u_{a,i}(t)$일 수밖에 없으므로 많아야 하나이다.

거꾸로 $H$를 이 식으로 정하자. $H_a$와 $\{\langle a \rangle \frown t : t \in H_a\}$는 전단사로 대응하고 $B$는 유한집합이므로, $B$의 원소를 늘어놓고 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3을 차례로 쓰면 $H$는 유한집합이다. 또 $\varepsilon \in H$이다. $\langle a \rangle \frown t$의 앞부분은 기호열의 (5)의 (iv)에 의해 $\langle a \rangle$의 앞부분, 곧 $\varepsilon$이나 $\langle a \rangle$이거나, $t$의 앞부분 $t'$에 대해 $\langle a \rangle \frown t'$이므로 $H$의 원소이다. 각 $H_a$가 $\varepsilon$을 원소로 가지므로 $\mathcal{A}(\varepsilon) = B$이고, $B \ne \emptyset$이므로 $\varepsilon$은 끝 이력이 아니다. $\langle a \rangle \frown t$ 꼴의 이력에서 고를 수 있는 행동은 $\Gamma_a$의 $t$에서 고를 수 있는 행동과 같으므로 끝 이력도 서로 대응하고, 위의 값으로 $c$와 $u_i$를 정하면 $\langle a \rangle$에서 시작하는 부분게임이 $\Gamma_a$이다.

## 예시와 반례

:::example[세 사람이 차례로 고르는 게임]
$\mathcal{A} = \{1, 2, 3\}$, $N = 3$이라 합시다. 처음에 사람 $1$이 $1$이나 $2$를 고릅니다. $1$을 고르면 사람 $2$가 $1$이나 $2$를 고르고, $1$이면 끝나고 $2$이면 다시 사람 $1$이 $1$이나 $2$를 고르고 끝납니다. 처음에 $2$를 고르면 사람 $3$이 $1$, $2$, $3$ 가운데 하나를 고르고 끝납니다. 이력은
$$
\begin{gathered}
\varepsilon,\ \langle 1 \rangle,\ \langle 2 \rangle,\ \langle 1, 2 \rangle, \\
\langle 1, 1 \rangle,\ \langle 1, 2, 1 \rangle,\ \langle 1, 2, 2 \rangle, \\
\langle 2, 1 \rangle,\ \langle 2, 2 \rangle,\ \langle 2, 3 \rangle
\end{gathered}
$$
의 $10$개이고, 뒤의 두 줄에 적은 $6$개가 끝 이력입니다. $c(\varepsilon) = c(\langle 1, 2 \rangle) = 1$, $c(\langle 1 \rangle) = 2$, $c(\langle 2 \rangle) = 3$입니다. 이득은 끝 이력마다 세 수를 적으면 되고, 예를 들어 다음과 같이 정할 수 있습니다.

| 끝 이력 | $u_1$ | $u_2$ | $u_3$ |
|---|---|---|---|
| $\langle 1, 1 \rangle$ | $2$ | $1$ | $0$ |
| $\langle 1, 2, 1 \rangle$ | $-1$ | $3$ | $1$ |
| $\langle 1, 2, 2 \rangle$ | $1$ | $0$ | $2$ |
| $\langle 2, 1 \rangle$ | $3$ | $0$ | $1$ |
| $\langle 2, 2 \rangle$ | $0$ | $2$ | $4$ |
| $\langle 2, 3 \rangle$ | $4$ | $1$ | $3$ |

$\langle 1 \rangle$에서 시작하는 부분게임의 이력은 $\varepsilon$, $\langle 1 \rangle$, $\langle 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 2, 2 \rangle$의 $5$개입니다. 여기서는 사람 $2$가 먼저 고르고, 사람 $3$은 한 번도 고르지 않습니다.
:::

:::example[처음 이력이 끝 이력인 게임]
$H = \{\varepsilon\}$은 조건을 모두 만족합니다. $E = \{\varepsilon\}$이고 $c$는 정의역이 공집합인 함수이며, 이득은 사람마다 실수 $u_i(\varepsilon)$ 하나입니다. 아무도 고르지 않고 끝나는 게임입니다. (3)에 의해 모든 전개형 게임의 끝 이력에서 시작하는 부분게임이 이런 게임입니다.
:::

:::example[위치에서 만든 전개형 게임]
성냥개비 $3$개에서 두 사람이 번갈아 $1$개나 $2$개를 가져가는 게임을 생각합시다. 행동을 가져가는 개수로 두면 이력은
$$
\begin{gathered}
\varepsilon,\ \langle 1 \rangle,\ \langle 2 \rangle,\ \langle 1, 1 \rangle, \\
\langle 1, 2 \rangle,\ \langle 2, 1 \rangle,\ \langle 1, 1, 1 \rangle
\end{gathered}
$$
의 $7$개이고, 끝 이력은 $\langle 1, 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 1, 1, 1 \rangle$입니다. 남은 개수를 위치로 하면 위치는 $0, 1, 2, 3$의 $4$개뿐입니다. $\langle 2 \rangle$와 $\langle 1, 1 \rangle$에서는 똑같이 $1$개가 남지만, 전개형 게임에서는 서로 다른 이력입니다. 차례도 $\langle 2 \rangle$에서는 둘째 사람, $\langle 1, 1 \rangle$에서는 첫 사람입니다.
:::

:::counterexample[도중이 빠진 기호열의 집합]
$H = \{\varepsilon, \langle 1, 2 \rangle\}$는 $\langle 1, 2 \rangle$의 앞부분 $\langle 1 \rangle$을 원소로 갖지 않으므로 전개형 게임의 이력의 집합이 아닙니다. 식으로만 따지면 $\mathcal{A}(\varepsilon) = \emptyset$이어서 $\varepsilon$에서 끝나는데, $\varepsilon$은 $\langle 1, 2 \rangle$의 진앞부분입니다. (1)의 판정이 앞부분에 대한 조건을 쓴다는 것을 보여 줍니다.
:::

:::counterexample[이력이 무한히 많은 집합]
$\mathcal{A} = \{1\}$이고 $H = \mathcal{A}^*$라 하면 앞부분에 대한 조건은 성립하지만 $H$는 무한집합입니다. 모든 이력에서 $1$을 고를 수 있으므로 끝 이력이 하나도 없고, (1)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[부분게임에서 한 번도 두지 않는 사람은 어떻게 합니까?]
그대로 사람으로 둡니다. (3)의 부분게임은 사람이 늘 $N$명이고, 두지 않는 사람에게도 끝 이력마다 이득이 있습니다. '세 사람이 차례로 고르는 게임'의 $\langle 1 \rangle$에서 시작하는 부분게임에서 사람 $3$은 고르지 않지만 $u_3$의 값은 $0$, $1$, $2$ 가운데 하나로 정해집니다.
:::

:::check[두 사람이 가위바위보처럼 동시에 내는 게임을 한 사람이 먼저 내는 것으로 적어도 같은 게임입니까?]
이 항목의 틀에서는 같지 않습니다. 사람 $1$이 먼저 $a$를 내면 사람 $2$는 이력 $\langle a \rangle$에서 고르고, 이력마다 따로 정할 수 있습니다. 동시에 낸다는 것은 사람 $2$가 무엇을 내든 $a$에 따라 달라지지 않아야 한다는 말인데, 이 조건을 적을 자리가 이 항목의 자료에는 없습니다. 동시에 고르는 게임은 전략형 게임으로 적습니다.
:::
