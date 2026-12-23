---
title: 내시의 존재 정리
title_en: Nash's Existence Theorem
aliases: [내시 정리, 내시 균형의 존재, 유한 게임의 균형의 존재, 내시 사상, Nash theorem, existence of Nash equilibria, Nash map]
kind: theorem
proof: full
field: game-theory
msc: ["91A10", "91A06", "55M20"]
level: undergrad
summary: 모든 유한 게임에는 혼합 내시 균형이 있다. 혼합 전략 프로필마다 이득을 늘려 주는 순수 전략 쪽으로 확률을 옮기는 연속 사상을 만들면, 그 고정점이 정확히 혼합 내시 균형이고, 브라우어 고정점 정리가 고정점의 존재를 준다. 혼합 내시 균형 전체는 콤팩트 집합을 이룬다.
requires: [strategic-form-game, pure-nash-equilibrium, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, brouwer-for-compact-convex-sets, entropy-of-a-finite-distribution, sum-over-a-finite-set, absolute-value, order-properties-of-reals, contraction-mapping, continuous-map, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-agrees-with-analysis, composition-of-continuous-maps, subspace-and-continuity, continuity-criteria, open-and-closed-sets-of-reals, closed-set, closed-subset-of-compact, compact-space, euclidean-metric-on-rn, subspace-topology, injective-surjective-bijective, inverse-function, matrix, finite-set]
sources:
  - ref: apt-strategic-games
    loc: "4 Mixed extension, Theorem 4.2 (Nash), Theorem 4.3 (Kakutani), p.13, Proof of Nash's Theorem, p.14; 3.1 Elimination of strictly dominated strategies, Example 3.5, p.7"
    checked: original
    note: "(2)의 진술이 Theorem 4.2 이다. 출처는 프로필마다 최적 대응들의 집합을 대응시키고 카쿠타니 정리(증명 없이 인용)를 써서 증명한다. 이 항목은 확률을 옮기는 함수 하나를 만들어 콤팩트 볼록집합의 브라우어 고정점 정리로 증명한다. Example 3.5 는 모든 사람의 전략의 집합이 자연수 전체이고 이득이 자기가 고른 수인 게임이고, 유한 게임이 아니면 내시 균형이 없을 수 있음을 보이는 데 쓰인다. 반례 '전략이 자연수 전체인 게임' 은 그 게임에서 사람이 하나인 경우이다."
  - ref: bonanno-game-theory
    loc: "5.2절, Theorem 5.1, p.193"
    checked: original
    note: "유한 게임에 혼합 내시 균형이 있다는 것을 진술하고, 고정점 정리가 필요하다며 증명을 주지 않는다."
  - ref: knight-game-theory-course
    loc: "Chapter 6 - Nash equilibria in mixed strategies, Nash's Theorem, Content/Chapter_06-Nash_Equilibria_in_mixed_strategies.md:28–84, 172–176; Homework 2, Homework/Homework_2.md:80–88"
    checked: original
    note: "같은 정리를 진술만 한다. 같은 장 28–84 는 동전 맞추기 게임의 균형을 최적 대응으로 구한다. 예시 '한 걸음 옮겨 보기' 의 게임이 그 게임이다. Homework 2 의 문제 6 은 두 사람의 전략이 둘씩인 경우에 이 정리를 증명하는 문제이다."
  - ref: roughgarden-barbados-lectures
    loc: "1.3 General Bimatrix Games, Theorem 1.14, p.20; 2.3.2 From Brouwer to Nash, p.26"
    checked: original
    note: "Theorem 1.14 는 두 사람 게임에서 혼합 내시 균형이 있다는 것이고, 사람과 전략이 유한 개이면 일반으로 성립한다는 말이 뒤에 있다. p.26 은 두 사람 게임에서 브라우어 고정점 정리로 내시의 정리를 얻는 증명의 줄거리를 적는다. 출처의 사상은 이득에서 바꾼 거리의 제곱을 뺀 것의 최댓점을 대응시키는 것이고, 이 항목의 사상과 다르다. 출처는 같은 논법이 사람이 유한 명인 게임에도 통한다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나와 그 [[mixed-extension-of-a-game|혼합 확장]]을 그 두 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$, 전략의 집합은 공집합이 아닌 유한집합 $S_1, \dots, S_N$, 혼합 전략 프로필 전체의 집합은 $X$이고, $\operatorname{PM}(S_i)$, $\delta_a$, $x_{-i}$, $\operatorname{list}_h$, $p$도 그 항목들의 것이다. 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. $\max\{a, b\}$는 두 실수의 [[absolute-value|최대]]이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**확률을 옮기는 사상.** $x \in X$, $i \in I$, $a \in S_i$에 대하여
$$
\begin{aligned}
&g_{i,a}(x) \\
&\quad = \max\{0,\ u_i(\delta_a, x_{-i}) - u_i(x)\}
\end{aligned}
$$
로 정한다. 이것은 $0$ 이상인 실수이다. $x \in X$와 $i \in I$에 대하여 함수 $f(x)_i : S_i \to \mathbb{R}$를
$$
f(x)_i(a) = \frac{x_i(a) + g_{i,a}(x)}{1 + \sum_{b \in S_i} g_{i,b}(x)}
$$
로 정한다. 분모는 $1$ 이상이다. $i$에서의 값이 $f(x)_i$인 $I$ 위의 함수를 $f(x)$로 쓴다.

1. (고정점과 혼합 내시 균형) 모든 $x \in X$에서 $f(x) \in X$이다. $x \in X$가 혼합 내시 균형인 것은 정확히 $f(x) = x$일 때이다.
2. (내시의 존재 정리) 모든 유한 게임에는 혼합 내시 균형이 있다.
3. (혼합 내시 균형의 집합) $J$, $n = |J|$와 전단사 $h : \{1, \dots, n\} \to J$가 혼합 확장의 (6)의 것이라 하자. $x$가 혼합 내시 균형일 때의 $\operatorname{list}_h(x)$ 전체의 집합은 공집합이 아닌 $\mathbb{R}^n$의 콤팩트 부분집합이다.
4. (순수 전략만으로는 모자란다) 순수 내시 균형이 없는 유한 게임이 있다. [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 (7)의 (i)의 게임이 그렇다. 그 게임의 모든 혼합 내시 균형 $x$에는 $\operatorname{supp} x_i$의 원소가 둘 이상인 $i \in I$가 있다.
:::

:::english
We take a finite game among the strategic form games together with its mixed extension, and use the notation of those two entries. Thus the set of players is $I = \{1, \dots, N\}$, the sets of strategies are nonempty finite sets $S_1, \dots, S_N$, the set of all mixed strategy profiles is $X$, and $\operatorname{PM}(S_i)$, $\delta_a$, $x_{-i}$, $\operatorname{list}_h$, $p$ are also as in those entries. Mixed Nash equilibria are those of the entry on mixed Nash equilibria and a criterion for them. $\max\{a, b\}$ is the maximum of two real numbers, and sums are sums over finite sets.

**The map that moves probability.** For $x \in X$, $i \in I$ and $a \in S_i$ we put
$$
\begin{aligned}
&g_{i,a}(x) \\
&\quad = \max\{0,\ u_i(\delta_a, x_{-i}) - u_i(x)\}.
\end{aligned}
$$
This is a real number $\ge 0$. For $x \in X$ and $i \in I$ we define a function $f(x)_i : S_i \to \mathbb{R}$ by
$$
f(x)_i(a) = \frac{x_i(a) + g_{i,a}(x)}{1 + \sum_{b \in S_i} g_{i,b}(x)}.
$$
The denominator is at least $1$. The function on $I$ whose value at $i$ is $f(x)_i$ is written $f(x)$.

1. (Fixed points and mixed Nash equilibria) $f(x) \in X$ for every $x \in X$. An element $x \in X$ is a mixed Nash equilibrium exactly when $f(x) = x$.
2. (Nash's existence theorem) Every finite game has a mixed Nash equilibrium.
3. (The set of mixed Nash equilibria) Let $J$, $n = |J|$ and the bijection $h : \{1, \dots, n\} \to J$ be as in (6) of the entry on the mixed extension. The set of all $\operatorname{list}_h(x)$ with $x$ a mixed Nash equilibrium is a nonempty compact subset of $\mathbb{R}^n$.
4. (Pure strategies are not enough) There is a finite game without a pure Nash equilibrium. The game in (7)(i) of the entry on best responses and pure Nash equilibria is one. For every mixed Nash equilibrium $x$ of that game there is an $i \in I$ such that $\operatorname{supp} x_i$ has at least two elements.
:::

## 직관

아무 혼합 전략 프로필 $x$에서 시작해 봅시다. 사람마다 "남들이 그대로라면 순수 전략 $a$로 바꿀 때 지금보다 얼마나 더 얻는가"를 잽니다. 더 얻는 만큼이 $g_{i,a}(x)$이고, 덜 얻거나 같으면 $0$입니다. 그리고 $a$의 확률에 이 수를 더합니다. 더한 것이 있으면 합이 $1$보다 커지므로 합으로 나누어 다시 확률로 만듭니다. 이렇게 이득이 늘어나는 쪽으로 확률을 옮긴 것이 $f(x)$입니다.

혼합 내시 균형에서는 바꾸어서 더 얻는 순수 전략이 없으므로 아무것도 옮겨지지 않습니다. 거꾸로가 이 증명의 핵심입니다. 옮겼는데도 제자리라면, 더할 것이 있었지만 나누면서 우연히 원래대로 돌아온 것은 아닐까요? 그럴 수 없습니다. 이득은 가중평균이므로, 확률이 양수인 순수 전략 가운데 지금 이득보다 더 주지 않는 것이 적어도 하나 있습니다. 그 전략에는 더해지는 것이 없습니다. 그런데도 확률이 그대로라면 나누는 수가 $1$이어야 하고, 그러면 더한 것이 모두 $0$입니다.

남은 일은 $f$에 고정점이 있다는 것입니다. 확률들을 한 줄로 늘어놓으면 $X$는 $\mathbb{R}^n$의 콤팩트 볼록집합이 되고 $f$는 그 위의 연속함수가 되므로 고정점 정리를 쓸 수 있습니다. 이 증명은 균형이 있다는 것만 보이고, 균형 하나를 고르는 방법은 주지 않습니다.

## 증명

:::idea
$f$의 고정점이 정확히 혼합 내시 균형임을 가중평균으로 보이고, $X$를 $\operatorname{Mix}_p$로 옮겨 [[brouwer-for-compact-convex-sets|콤팩트 볼록집합의 브라우어 고정점 정리]]를 쓴다.
:::

:::hint
$f(x) = x$이고 $g_{i,a}(x) = 0$, $x_i(a) > 0$인 $a$가 있다면, $i$의 분모는 얼마입니까?
:::

:::hint
그런 $a$는 왜 있을까요? $x_i$의 확률이 양수인 모든 순수 전략이 $u_i(x)$보다 큰 이득을 준다고 하고 가중평균을 보세요.
:::

:::hint
$\max\{0, t\}$는 $\frac{1}{2}(t + |t|)$입니다. 옮긴 사상의 성분마다 분자와 분모가 연속이고 분모가 $1$ 이상임을 확인하세요.
:::

:::proof
**(1).** *$f(x) \in X$이다.* $i \in I$라 하고 $c_i(x) = 1 + \sum_{b \in S_i} g_{i,b}(x)$로 쓰자. $g_{i,b}(x) \ge 0$이므로 $c_i(x) \ge 1$이다. $f(x)_i$의 값은 $0$ 이상이고, $\sum_{a \in S_i} x_i(a) = 1$이므로 유한집합 위의 합의 (4)의 (i)에 의해 그 합은 $c_i(x)^{-1}\bigl(1 + \sum_{a \in S_i} g_{i,a}(x)\bigr) = 1$이다. 따라서 $f(x)_i \in \operatorname{PM}(S_i)$이고 $f(x) \in X$이다.

*혼합 내시 균형이면 고정점이다.* $x$가 혼합 내시 균형이면 혼합 내시 균형과 그 판정의 (2)의 (b)에 의해 모든 $i$와 $a \in S_i$에서 $u_i(\delta_a, x_{-i}) - u_i(x) \le 0$이므로 $g_{i,a}(x) = 0$이다. 그러면 $c_i(x) = 1$이고 $f(x)_i(a) = x_i(a)$이다.

*고정점이면 혼합 내시 균형이다.* $f(x) = x$이고 $i \in I$라 하자. $x = (x_i, x_{-i})$이므로 게임의 혼합 확장의 (5)의 (iii)에 의해 $u_i(\delta_a, x_{-i}) \le u_i(x)$인 $a \in \operatorname{supp} x_i$가 있다. 이 $a$에서 $g_{i,a}(x) = 0$이고 $x_i(a) > 0$이다. $f(x)_i(a) = x_i(a)$이므로
$$
x_i(a) = \frac{x_i(a)}{c_i(x)}
$$
이고, $x_i(a) \ne 0$이므로 $c_i(x) = 1$이다. 곧 $\sum_{b \in S_i} g_{i,b}(x) = 0$이다. 항이 모두 $0$ 이상이므로 유한집합 위의 합의 (1)의 (iii)과 (5)의 (iii)에 의해 모든 $b \in S_i$에서 $0 \le g_{i,b}(x) \le 0$, 곧 $g_{i,b}(x) = 0$이다. $u_i(\delta_b, x_{-i}) - u_i(x) \le g_{i,b}(x) = 0$이므로 $u_i(\delta_b, x_{-i}) \le u_i(x)$이다. $i$와 $b$가 임의이므로 혼합 내시 균형과 그 판정의 (2)의 (b)에 의해 $x$는 혼합 내시 균형이다.

**(2).** *옮긴 사상.* 게임의 혼합 확장의 (6)의 $n = |J|$, 전단사 $h : \{1, \dots, n\} \to J$, 전사 $p$, 전단사 $\operatorname{list}_h : X \to \operatorname{Mix}_p$를 잡는다. $\operatorname{list}_h$의 역함수를 $\ell$이라 하고, $z$를 $\operatorname{list}_h(f(\ell(z)))$로 보내는 함수를 $\varphi : \operatorname{Mix}_p \to \operatorname{Mix}_p$라 하자. (1)에 의해 $f(\ell(z)) \in X$이므로 이것은 뜻이 있다. $\varphi$가 연속임을 보인다. $\operatorname{Mix}_p \subseteq \mathbb{R}^n$에는 부분공간 위상을 준다.

*성분의 식.* $k \in \{1, \dots, n\}$에 대하여 $h(k) = (i, a)$일 때 $G_k : \mathbb{R}^n \to \mathbb{R}$를
$$
G_k(z) = \max\{0,\ F_{i,i,a}(z) - F_i(z)\}
$$
로 정한다. $F_i$와 $F_{i,i,a}$는 게임의 혼합 확장의 (6)의 (ii)의 연속함수이다. 그 식에 의해 $z = \operatorname{list}_h(x)$이면 $G_k(z) = g_{i,a}(x)$이다. $h(l)$의 첫째 성분이 $i$인 $l$ 전체는 $p(l) = p(k)$인 $l$ 전체이고, $l$에 $h(l)$의 둘째 성분을 대응시키면 이 집합에서 $S_i$로의 전단사가 된다. 그래서 유한집합 위의 합의 (3)에 의해, $D_k(z)$를 $1$과 $p(l) = p(k)$인 $l$에 대한 $G_l(z)$의 합을 더한 것으로 두면 $D_k(\operatorname{list}_h(x)) = c_i(x)$이다. 따라서 모든 $z \in \operatorname{Mix}_p$에서 $\varphi(z)$의 $k$번째 값은
$$
\varphi(z)_k = \frac{z_k + G_k(z)}{D_k(z)}
$$
이다.

*연속.* [[absolute-value|절댓값]]의 정의에 의해 모든 실수 $t$에서 $\max\{0, t\} = \frac{1}{2}(t + |t|)$이므로, [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $t$를 $\max\{0, t\}$로 보내는 함수 $\mathbb{R} \to \mathbb{R}$는 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 $F_{i,i,a} - F_i$는 연속이므로, 해석학 입문의 연속과 위상의 연속이 같다는 것([[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3))과 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $G_k$는 연속이다. $D_k$는 연속함수의 유한 합이므로 ℝᵐ 값 함수의 연속의 (2)를 되풀이해 쓰면 연속이고, 값이 $1$ 이상이다. $T = \{t \in \mathbb{R} : 1 \le t\}$ 위에서 $t$를 $t^{-1}$로 보내는 함수도 연속함수의 합·곱·몫의 (3)과 같은 까닭으로 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $D_k : \mathbb{R}^n \to T$는 연속이므로, $z$를 $D_k(z)^{-1}$로 보내는 함수 $\mathbb{R}^n \to \mathbb{R}$는 합성으로서 연속이다. 따라서 $z$를 $(z_k + G_k(z))D_k(z)^{-1}$로 보내는 함수 $\mathbb{R}^n \to \mathbb{R}$는 연속이고, 부분공간 위상과 연속의 (2)에 의해 $\operatorname{Mix}_p$로 제한한 것도 연속이다. ℝᵐ 값 함수의 연속의 (1)에 의해 $\varphi$는 $\operatorname{Mix}_p$에서 $\mathbb{R}^n$으로의 함수로 연속이고, 값이 $\operatorname{Mix}_p$에 들므로 부분공간 위상과 연속의 (3)의 (i)에 의해 $\varphi : \operatorname{Mix}_p \to \operatorname{Mix}_p$는 연속이다.

*고정점.* $\operatorname{Mix}_p$는 공집합이 아닌 콤팩트 볼록집합이므로 콤팩트 볼록집합의 브라우어 고정점 정리의 (2)의 (i)에 의해 $\varphi(z) = z$인 $z \in \operatorname{Mix}_p$가 있다. $x = \ell(z)$로 두면 $\operatorname{list}_h(f(x)) = z = \operatorname{list}_h(x)$이고, $\operatorname{list}_h$가 단사이므로 $f(x) = x$이다. (1)에 의해 $x$는 혼합 내시 균형이다.

**(3).** 적힌 집합을 $E$라 하자. (2)에 의해 $E \ne \emptyset$이다. 혼합 내시 균형과 그 판정의 (2)의 (b)와 게임의 혼합 확장의 (6)에 의해, $E$는 모든 $i \in I$와 $a \in S_i$에서 $F_{i,i,a}(z) - F_i(z) \le 0$인 $z \in \operatorname{Mix}_p$ 전체의 집합이다. $(i, a) \in J$마다 $F_{i,i,a} - F_i$는 $\mathbb{R}^n$ 위의 연속함수이고 $\{t \in \mathbb{R} : t \le 0\}$은 닫힌집합이므로([[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (2)), [[continuity-criteria|연속의 판정]]의 (1)에 의해 $\{z \in \mathbb{R}^n : F_{i,i,a}(z) - F_i(z) \le 0\}$은 닫힌집합이다. [[closed-set|위상공간의 닫힌집합]]의 (2)에 의해 이 집합들 전체의 교집합 $H$도 닫힌집합이다. $E = \operatorname{Mix}_p \cap H$이고 $\operatorname{Mix}_p$는 콤팩트 부분집합이므로, [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $E$는 콤팩트 부분집합이다.

**(4).** 첫 두 문장은 최적 대응과 순수 내시 균형의 (7)의 (i)이다. $x$가 그 게임의 혼합 내시 균형이고 모든 $i$에서 $\operatorname{supp} x_i$의 원소가 하나라 하자. 그 원소를 $s(i)$라 하면 $x_i$는 $s(i)$ 밖에서 $0$이고 합이 $1$이므로 $x_i = \delta_{s(i)}$이고 $x = \delta(s)$이다. 혼합 내시 균형과 그 판정의 (4)에 의해 $s$가 순수 내시 균형이 되어 어긋난다.
:::

## 예시와 반례

:::example[한 걸음 옮겨 보기]
$A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$일 때 행렬 $A$, $-A$로 적은 게임에서 $x = (e_1, e_1)$이라 합시다. $u_1(x) = 1$이고 순수 전략 $2$로 바꾸면 $-1$이므로 사람 $1$의 $g$는 모두 $0$입니다. $u_2(x) = -1$이고 순수 전략 $2$로 바꾸면 $1$이므로 $g_{2,2}(x) = 2$, $g_{2,1}(x) = 0$입니다. 사람 $2$의 분모는 $1 + 0 + 2 = 3$이고 $f(x) = \bigl(e_1, \bigl(\frac{1}{3}, \frac{2}{3}\bigr)\bigr)$입니다. $x$가 움직였으므로 혼합 내시 균형이 아닙니다. 두 사람이 모두 $\bigl(\frac{1}{2}, \frac{1}{2}\bigr)$을 쓰는 프로필에서는 $u_1$과 $u_2$가 순수 전략으로 바꾼 것까지 모두 $0$이어서 $g$가 모두 $0$이고, $f$는 이 프로필을 움직이지 않습니다.
:::

:::example[모든 사람의 전략이 하나일 때]
모든 $S_i$의 원소가 하나이면 혼합 확장의 (2)의 (i)에 의해 $X$의 원소도 하나입니다. 바꿀 수 있는 것이 없으므로 $g_{i,a}(x) = 0$이고, 그 하나의 프로필이 혼합 내시 균형입니다. (3)의 집합은 모든 성분이 $1$인 벡터 하나로 이루어집니다.
:::

:::counterexample[전략이 자연수 전체인 게임]
유한 게임이라는 가정을 빼면 균형이 없을 수 있습니다. $N = 1$, $S_1 = \mathbb{N}$이고 $a$를 고르면 이득이 $a$인 게임을 봅시다. $a$를 고르는 것보다 $a + 1$을 고르는 것이 언제나 이득이 크므로 순수 내시 균형이 없습니다. 확률을 허락해도 같습니다. 유한 개의 자연수에만 양의 확률을 두는 $y$의 이득을 그 가중평균으로 정하면, $M$이 그 자연수 가운데 가장 큰 것일 때 $y$의 이득은 $M$ 이하이고, 순수 전략 $M + 1$이 더 큰 이득을 줍니다.
:::

## 확인 질문

:::check[$f$를 되풀이해 쓰면 혼합 내시 균형에 가까워집니까?]
이 정리는 그런 말을 하지 않습니다. 증명은 $f$에 고정점이 있다는 것을 브라우어 고정점 정리에서 얻었을 뿐이고, $x$, $f(x)$, $f(f(x))$, …가 고정점으로 다가간다는 것은 보이지 않았습니다. 고정점 하나를 찾는 방법도 주지 않습니다.
:::

:::check[$x_i(a) = 0$인 순수 전략 $a$에서 $g_{i,a}(x) = 0$이라는 것만으로는 왜 $c_i(x) = 1$을 얻지 못합니까?]
$f(x) = x$에서 나오는 등식 $x_i(a) = \dfrac{x_i(a)}{c_i(x)}$가 $0 = 0$이 되어 $c_i(x)$에 대해 아무것도 말하지 않기 때문입니다. 그래서 증명은 $x_i(a) > 0$이면서 $g_{i,a}(x) = 0$인 $a$를 찾습니다. 그런 $a$가 있다는 것이 가중평균에서 나오는 사실입니다.
:::
