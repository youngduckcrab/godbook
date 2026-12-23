---
title: 한–바나흐 정리
title_en: Hahn–Banach Theorem
aliases: [한-바나흐 정리, 가분 노름공간의 한–바나흐 정리, 유계 범함수의 연장, 노름을 재는 범함수, Hahn–Banach theorem, Hahn–Banach extension theorem, norming functional]
kind: theorem
field: functional-analysis
msc: ["46A22", "46B10", "46B26", "03E25"]
level: undergrad
summary: 가분 노름공간의 부분공간에서 정해진 유계 범함수는 노름을 키우지 않고 전체로 연장된다. 그래서 영벡터가 아닌 벡터마다 그 크기를 그대로 재는 노름 1인 범함수가 있고, 닫힌 부분공간과 그 밖의 점을 범함수로 가를 수 있다. 연장하는 값을 상한 하나로 정하므로 선택 공리를 쓰지 않고, 공간이 완비일 필요도 없다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, separable-normed-space, extension-from-a-dense-subspace, space-of-bounded-functions-is-banach, lp-space-on-a-set, duals-of-lp-spaces, linear-maps-over-a-field, span-and-independence-over-a-field, vector-space-over-a-field, complex-field, complex-conjugate, modulus-of-complex-number, upper-bound-and-supremum, least-upper-bound-property, distance-to-a-set, dense-subset, interior-and-closure, recursion-theorem]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "4.1 Extending linear functionals, Theorem 47 (Finite Extension Theorem, pp.21–22), Theorem 49 (p.22), Theorem 52 와 앞뒤 문단 (p.24)"
    checked: original
    note: "Theorem 52 는 가분 바나흐 공간의 부분공간에서 정한 유계 범함수가 연속으로 연장된다는 것이고, 조밀한 수열의 벡터를 하나씩 더하며 값을 닫힌구간의 가장 큰 값으로 정한다. 이 항목의 (1)은 그 닫힌구간의 가장 작은 값을 쓴다. 출처는 실수 스칼라에서 진술하고, 연장의 노름이 같다는 것은 진술에 적지 않으며, 바나흐 공간을 가정한다. 이 항목은 노름공간에서 진술한다. Theorem 47 은 아열형 함수(sublinear function)로 눌리는 범함수를 벡터 하나만큼 넓히는 정리이다. 출처의 Theorem 49 는 가분을 가정하지 않은 꼴이 선택 공리 없는 집합론 ZF 에서 증명되지 않는다고 적는다."
  - ref: arcozzi-functional-analysis
    loc: "3.2 The Hahn-Banach Theorem and some of its consequences, Exercise 3.1 (p.57), Theorem 3.4 (pp.58–59), Exercise 3.2 (p.59), Theorem 3.5 (pp.59–60)"
    checked: original
    note: "Theorem 3.4 는 볼록 범함수로 눌리는 실수 범함수의 연장 정리이고 초른 보조정리를 쓴다. Exercise 3.2 는 가분 바나흐 공간에서 초른 보조정리 없이 증명하는 순서로, 폐포까지 먼저 넓히고 아직 들지 않은 첫 항을 하나씩 더한 다음 합집합의 폐포로 넓힌다. (2)의 증명과 길이 같다. 이 항목은 이미 든 항에서도 같은 식을 쓰므로 경우를 나누지 않고, 폐포로 넓히는 일은 마지막에 한 번만 한다. Theorem 3.5 는 복소수 스칼라의 경우를 실수부로 옮긴다. (2)의 뒷부분이 같은 방법이다. Exercise 3.1 은 힐베르트 공간의 닫힌 부분공간에서 정한 유계 범함수의 노름이 같은 연장이 있고 하나뿐임을 보이라는 문제이다. 예 '연장이 여럿인 경우'의 노름은 내적에서 오는 것이 아니다."
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Corollaries 3.1–3.3 (pp.61–62), Theorem 3.7 (p.62), Exercise 3.9 (p.63)"
    checked: original
    note: "Corollary 3.1 은 노름이 같은 연장((2)), Corollary 3.2 는 벡터의 노름을 재는 범함수((3)의 (i)), Corollary 3.3 은 부분공간에서 0 이고 y 에서 부분공간까지의 거리를 값으로 하는 노름 1인 범함수((4)의 (i))이다. Corollary 3.3 의 진술은 거리가 0 인 경우를 빼지 않는데, 부분공간이 조밀하면 그 부분공간에서 0 인 유계 범함수는 영사상뿐이므로 그런 범함수가 없다. 이 항목은 거리가 양수라고 가정한다. Theorem 3.7 은 두 번 쌍대를 취한 공간으로 가는 사상이 노름을 지킨다는 것이다((5)). Exercise 3.9 는 ℕ 위의 ℓ¹ 에서 첫 좌표를 재는 범함수의 노름 1인 연장을 모두 구하라는 문제이고, 예 '연장이 여럿인 경우'는 번호가 둘인 경우이다."
  - ref: mathlib4-functional-analysis
    loc: "exists_extension_norm_eq, exists_dual_vector, exists_dual_vector'', Analysis/Normed/Module/HahnBanach.lean:40–50, 64–83, 85–93"
    checked: original
    note: "차례로 (2), (3)의 (i), 그리고 영벡터까지 넣어 노름이 1 이하인 범함수로 쓴 꼴의 형식 증명이다. 가분을 가정하지 않는다."
  - ref: arcozzi-functional-analysis
    loc: "3.1 Zorn’s lemma and some of its consequences, Proposition 3.2 와 증명 (p.57); 5장의 머리글 (pp.117–118)"
    checked: original
    note: "Proposition 3.2 는 무한차원 힐베르트 공간 전체에서 정의된 유계가 아닌 범함수를 하멜 기저로 얻는다. 5장의 머리글은 연속함수에 1 에서의 값을 주는 범함수가 L² 의 노름으로 유계가 아니라는 것을 xⁿ 으로 보이고, 유계인 연장이 없다고 적는다. 반례 '유계가 아닌 범함수'도 같은 함수들을 쓰며, 고른 노름과 1 에서의 미분계수에 대한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이다. 유계 작용소, 작용소 노름 $\lVert \cdot \rVert_{\mathrm{op}}$, 제한 $F|_M$은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, \mathbb{K})$는 [[space-of-bounded-operators|유계 작용소의 공간]], 영사상 $o$도 유계 작용소와 작용소 노름의 것이다. 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 점과 집합 사이의 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. $\mathscr{L}(X, \mathbb{K})$의 원소는 [[duals-of-lp-spaces|수열공간의 유계 범함수]]에서 이름 붙인 $X$ 위의 유계 범함수이다. 아래에서 $X$는 $\mathbb{K}$ 위의 노름공간, $M$은 $X$의 부분공간이고 $f \in \mathscr{L}(M, \mathbb{K})$이다.

1. (벡터 하나만큼의 연장) $\mathbb{K} = \mathbb{R}$이고 $v \in X$라 하자. $X$는 가분이 아니어도 된다. $M + \mathbb{R}v = \{m + tv : m \in M,\ t \in \mathbb{R}\}$은 $X$의 부분공간이고, 상한
   $$
   \begin{aligned}
   \alpha = \sup\{&f(m) \\
   &- \lVert f \rVert_{\mathrm{op}} \lVert m - v \rVert_X \\
   &: m \in M\}
   \end{aligned}
   $$
   이 있다. $m \in M$, $t \in \mathbb{R}$에 대하여
   $$
   g(m + tv) = f(m) + t\alpha
   $$
   로 정하면 $g$는 $M + \mathbb{R}v$ 위의 유계 범함수이고, $g|_M = f$이며 $\lVert g \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$이다. $v \in M$이면 $\alpha = f(v)$이고 $g = f$이다.
2. (**한–바나흐 정리**, Hahn–Banach theorem) $X$가 가분이면, $F|_M = f$이고 $\lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$인 $F \in \mathscr{L}(X, \mathbb{K})$가 있다. $X$는 바나흐 공간이 아니어도 되고 $M$은 닫혀 있지 않아도 된다.
3. (노름을 재는 범함수) $X$가 가분이고 $x \in X$라 하자.
   - (i) $x \ne 0_X$이면 $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 $\varphi(x) = \lVert x \rVert_X$인 $\varphi \in \mathscr{L}(X, \mathbb{K})$가 있다.
   - (ii) $\lVert \varphi \rVert_{\mathrm{op}} \le 1$인 $\varphi \in \mathscr{L}(X, \mathbb{K})$에 대한 $|\varphi(x)|$ 가운데 가장 큰 값이 있고, 그 값은 $\lVert x \rVert_X$이다.
   - (iii) 모든 $\varphi \in \mathscr{L}(X, \mathbb{K})$에서 $\varphi(x) = 0$이면 $x = 0_X$이다. 따라서 $X$의 서로 다른 두 벡터 $x$, $x'$마다 $\varphi(x) \ne \varphi(x')$인 유계 범함수 $\varphi$가 있다.
4. (부분공간과 점을 가르기) $X$가 가분이라 하자.
   - (i) $v \in X$이고 $\delta = \operatorname{dist}(v, M) > 0$이면, $\varphi|_M = o$, $\varphi(v) = \delta$이고 $\lVert \varphi \rVert_{\mathrm{op}} = 1$인 $\varphi \in \mathscr{L}(X, \mathbb{K})$가 있다.
   - (ii) $v \in X$에 대하여, $v \in \overline{M}$인 것은 정확히 $\varphi|_M = o$인 모든 $\varphi \in \mathscr{L}(X, \mathbb{K})$에서 $\varphi(v) = 0$일 때이다.
   - (iii) $M$이 $X$에서 조밀한 것은 정확히 $\varphi|_M = o$인 $\varphi \in \mathscr{L}(X, \mathbb{K})$가 $o$뿐일 때이다.
5. (두 번 취한 쌍대공간) $X$가 가분이고 $Z = \mathscr{L}(X, \mathbb{K})$라 하자. $x \in X$에 대하여 $(Jx)(\varphi) = \varphi(x)$로 정한 $Jx$는 $\mathscr{L}(Z, \mathbb{K})$의 원소이고, $J : X \to \mathscr{L}(Z, \mathbb{K})$는 선형사상이며 모든 $x$에서 $\lVert Jx \rVert_{\mathrm{op}} = \lVert x \rVert_X$이다.
:::

:::english
The scalars $\mathbb{K}$ and normed spaces are as in the entry on normed spaces, and separability as in the entry on separable metric spaces. Bounded operators, the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ and restrictions $F|_M$ are as in the entry on bounded operators, $\mathscr{L}(X, \mathbb{K})$ as in the entry on the space of bounded operators, and the zero map $o$ is also as in the entry on bounded operators. Subspaces are as in the entry on span and linear independence over a field, and the distance $\operatorname{dist}$ between a point and a set as in the entry on that distance. The elements of $\mathscr{L}(X, \mathbb{K})$ are the bounded functionals on $X$ named in the entry on bounded functionals on sequence spaces. Below, $X$ is a normed space over $\mathbb{K}$, $M$ is a subspace of $X$ and $f \in \mathscr{L}(M, \mathbb{K})$.

1. (Extending by one vector) Let $\mathbb{K} = \mathbb{R}$ and $v \in X$. Here $X$ need not be separable. The set $M + \mathbb{R}v = \{m + tv : m \in M,\ t \in \mathbb{R}\}$ is a subspace of $X$, and the supremum
   $$
   \begin{aligned}
   \alpha = \sup\{&f(m) \\
   &- \lVert f \rVert_{\mathrm{op}} \lVert m - v \rVert_X \\
   &: m \in M\}
   \end{aligned}
   $$
   exists. Setting, for $m \in M$ and $t \in \mathbb{R}$,
   $$
   g(m + tv) = f(m) + t\alpha
   $$
   defines a bounded functional $g$ on $M + \mathbb{R}v$ with $g|_M = f$ and $\lVert g \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$. If $v \in M$, then $\alpha = f(v)$ and $g = f$.
2. (**Hahn–Banach theorem**) If $X$ is separable, then there is an $F \in \mathscr{L}(X, \mathbb{K})$ with $F|_M = f$ and $\lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$. $X$ need not be a Banach space and $M$ need not be closed.
3. (Norming functionals) Let $X$ be separable and $x \in X$.
   - (i) If $x \ne 0_X$, then there is a $\varphi \in \mathscr{L}(X, \mathbb{K})$ with $\lVert \varphi \rVert_{\mathrm{op}} = 1$ and $\varphi(x) = \lVert x \rVert_X$.
   - (ii) Among the values $|\varphi(x)|$ for $\varphi \in \mathscr{L}(X, \mathbb{K})$ with $\lVert \varphi \rVert_{\mathrm{op}} \le 1$ there is a largest one, and it equals $\lVert x \rVert_X$.
   - (iii) If $\varphi(x) = 0$ for every $\varphi \in \mathscr{L}(X, \mathbb{K})$, then $x = 0_X$. Hence for any two distinct vectors $x$, $x'$ of $X$ there is a bounded functional $\varphi$ with $\varphi(x) \ne \varphi(x')$.
4. (Separating a point from a subspace) Let $X$ be separable.
   - (i) If $v \in X$ and $\delta = \operatorname{dist}(v, M) > 0$, then there is a $\varphi \in \mathscr{L}(X, \mathbb{K})$ with $\varphi|_M = o$, $\varphi(v) = \delta$ and $\lVert \varphi \rVert_{\mathrm{op}} = 1$.
   - (ii) For $v \in X$, we have $v \in \overline{M}$ exactly when $\varphi(v) = 0$ for every $\varphi \in \mathscr{L}(X, \mathbb{K})$ with $\varphi|_M = o$.
   - (iii) $M$ is dense in $X$ exactly when $o$ is the only $\varphi \in \mathscr{L}(X, \mathbb{K})$ with $\varphi|_M = o$.
5. (The dual taken twice) Let $X$ be separable and $Z = \mathscr{L}(X, \mathbb{K})$. For $x \in X$, the map $Jx$ defined by $(Jx)(\varphi) = \varphi(x)$ is an element of $\mathscr{L}(Z, \mathbb{K})$, and $J : X \to \mathscr{L}(Z, \mathbb{K})$ is a linear map with $\lVert Jx \rVert_{\mathrm{op}} = \lVert x \rVert_X$ for every $x$.
:::

## 직관

유계 범함수는 벡터를 수 하나로 재는 자입니다. 노름공간의 정의만 보아서는 이런 자가 얼마나 많은지 알 수 없습니다. 한–바나흐 정리는 작은 부분공간에서 만든 자를 전체에서 쓰는 자로 넓힐 수 있고, 그러면서 노름도 커지지 않는다고 말합니다. 직선 위에서는 자를 만들기 쉬우므로 (3)처럼 원하는 벡터를 정확히 재는 자를 얻습니다.

벡터 하나 $v$를 더할 때 정할 것은 $v$에서의 값 $\alpha$ 하나뿐입니다. 노름을 키우지 않으려면 모든 $m \in M$에 대하여 $|f(m) - \alpha| \le \lVert f \rVert_{\mathrm{op}} \lVert m - v \rVert_X$여야 합니다. 이 조건은 $m$마다 $\alpha$가 들어야 할 닫힌구간을 하나씩 줍니다. 삼각부등식이 이 구간들의 왼쪽 끝이 어느 것도 다른 구간의 오른쪽 끝을 넘지 않게 해 주므로 모든 구간에 공통인 수가 있습니다. 이 항목은 그 가운데 가장 작은 것, 곧 왼쪽 끝들의 상한을 씁니다.

가분인 공간에서는 조밀한 수열의 벡터를 하나씩 더해 가면 충분합니다. 그렇게 얻은 부분공간이 조밀하므로 남은 벡터에서의 값은 연속으로 정해집니다. 값을 정하는 식이 하나로 주어져 있어서 단계마다 고를 것이 없습니다. Asaf Karagila 의 강의록은 가분을 가정하지 않은 꼴이 선택 공리 없는 집합론에서 증명되지 않는다고 적습니다.

유계 작용소의 열린 사상 정리나 고른 유계 원리와 달리 이 정리에는 $X$의 완비가 필요 없습니다. 베어 범주 정리를 쓰지 않고, 값이 들어가는 $\mathbb{K}$가 바나흐 공간인 것으로 충분합니다.

## 증명

:::idea
실수 스칼라에서 벡터 하나를 더하는 단계를 상한의 식으로 정하고, 조밀한 수열의 항을 차례로 더한 다음 폐포로 넓힌다. 복소수 스칼라에서는 실수부를 실수 범함수로 넓히고, 실수부에서 범함수를 되찾는다.
:::

:::hint
$t \ne 0$이면 $m + tv = -t\,(-t^{-1}m - v)$이다. 그래서 $M + \mathbb{R}v$에서의 어림은 $m - v$ 꼴의 벡터에서의 어림으로 옮겨진다.
:::

:::hint
복소수 범함수 $f$의 실수부를 $u$라 하면 $f(x) = u(x) - i\,u(ix)$이다.
:::

:::proof
유계 작용소와 작용소 노름의 (2)의 (i)을 "기본 어림"이라 부르자. $F|_M = f$이면 같은 항목의 (6)에 의해 $\lVert f \rVert_{\mathrm{op}} \le \lVert F \rVert_{\mathrm{op}}$이므로, 노름이 같다는 것을 보이려면 $\lVert F \rVert_{\mathrm{op}} \le \lVert f \rVert_{\mathrm{op}}$만 보이면 된다.

**(1).** $c = \lVert f \rVert_{\mathrm{op}}$라 하자. $M + \mathbb{R}v$가 부분공간이라는 것은 $(m + tv) + (m' + t'v) = (m + m') + (t + t')v$와 $\beta(m + tv) = \beta m + (\beta t)v$에서 나온다. $m, m' \in M$이면
$$
\begin{aligned}
&f(m) - f(m') = f(m - m') \\
&\quad \le c\, \lVert m - m' \rVert_X \\
&\quad \le c\, \lVert m - v \rVert_X \\
&\qquad + c\, \lVert m' - v \rVert_X
\end{aligned}
$$
이므로 $f(m) - c\, \lVert m - v \rVert_X \le f(m') + c\, \lVert m' - v \rVert_X$이다. $0_X \in M$이므로 진술의 집합은 공집합이 아니고, 오른쪽은 그 집합의 상계이다. 따라서 [[least-upper-bound-property|최소상계 성질]]에 의해 $\alpha$가 있고, 모든 $m \in M$에서 $f(m) - c\, \lVert m - v \rVert_X \le \alpha \le f(m) + c\, \lVert m - v \rVert_X$, 곧
$$
|f(m) - \alpha| \le c\, \lVert m - v \rVert_X
$$
이다. 이것을 (★)라 하자. $v \in M$이면 $m = v$를 넣어 $\alpha = f(v)$를 얻는다.

*$g$는 잘 정해진다.* $m + tv = m' + t'v$라 하자. $t = t'$이면 $m = m'$이다. $t \ne t'$이면 $v = (t' - t)^{-1}(m - m') \in M$이므로 $\alpha = f(v)$이고, $f(m) + t\alpha = f(m + tv) = f(m' + t'v) = f(m') + t'\alpha$이다. 앞의 두 식에 의해 $g$는 선형이다. $t = 0$으로 두면 $g|_M = f$이고, $v \in M$이면 $M + \mathbb{R}v = M$이므로 $g = f$이다.

*노름.* $t = 0$이면 기본 어림에 의해 $|g(m)| \le c\, \lVert m \rVert_X$이다. $t \ne 0$이면 $m_1 = -t^{-1}m \in M$에 대하여 $f(m) + t\alpha = -t\,(f(m_1) - \alpha)$이고 $m + tv = -t\,(m_1 - v)$이므로 (★)에 의해
$$
\begin{aligned}
|g(m + tv)| &= |t|\, |f(m_1) - \alpha| \\
&\le c\, |t|\, \lVert m_1 - v \rVert_X \\
&= c\, \lVert m + tv \rVert_X
\end{aligned}
$$
이다. 따라서 $\lVert g \rVert_{\mathrm{op}} \le c$이다.

**(2).** *$\mathbb{K} = \mathbb{R}$인 경우.* $s$를 $X$에서 조밀한 수열이라 하자. $X$의 부분공간 $N$과 $g \in \mathscr{L}(N, \mathbb{R})$의 순서쌍 $(N, g)$ 가운데 $M \subseteq N$, $g|_M = f$, $\lVert g \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$인 것 전체의 집합을 $\mathcal{E}$라 하자. $(M, f) \in \mathcal{E}$이다. $(N, g) \in \mathcal{E}$이고 $v \in X$이면, $N$과 $g$와 $v$에 (1)을 써서 얻은 $N + \mathbb{R}v$와 그 위의 범함수의 순서쌍도 $\mathcal{E}$에 속하고, 이것은 $(N, g)$와 $v$만으로 정해진다. 따라서 [[recursion-theorem|재귀 정리]]에 의해 $\mathcal{E}$의 수열 $(M_n, f_n)$을
$$
\begin{aligned}
&(M_1, f_1) = (M, f), \\
&(M_{n+1}, f_{n+1}) \text{은 } (M_n, f_n) \text{과} \\
&\quad v = s(n) \text{에서 (1)로 얻은 쌍}
\end{aligned}
$$
으로 정할 수 있다. $M_n \subseteq M_{n+1}$이고 $f_{n+1}|_{M_n} = f_n$이므로, $n \le k$이면 $M_n \subseteq M_k$이고 $f_k|_{M_n} = f_n$이다.

$W = \bigcup \{M_n : n \in \mathbb{N}\}$이라 하자. $W$의 두 원소는 어느 한 $M_n$에 함께 속하므로 $W$는 부분공간이다. $w \in W$에 대하여 $w \in M_n$인 $n$을 써서 $F_0(w) = f_n(w)$로 정하면 이 값은 $n$과 무관하고, $F_0$은 $W$ 위의 선형사상이며 $|F_0(w)| \le \lVert f \rVert_{\mathrm{op}} \lVert w \rVert_X$이다. 모든 $n$에서 $s(n) \in M_{n+1} \subseteq W$이므로 $W$는 $X$에서 조밀하다. $\mathbb{R}$은 바나흐 공간이므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $F_0$을 연장하는 $F \in \mathscr{L}(X, \mathbb{R})$가 있고 $\lVert F \rVert_{\mathrm{op}} = \lVert F_0 \rVert_{\mathrm{op}} \le \lVert f \rVert_{\mathrm{op}}$이다. $F|_M = F_0|_M = f$이다.

*$\mathbb{K} = \mathbb{C}$인 경우.* 실수 $t$와 $x \in X$에 대하여 $tx$를 $\iota(t)x$로 정하면 $X$는 $\mathbb{R}$ 위의 벡터공간이고, $\lVert \iota(t) x \rVert_X = |t|\, \lVert x \rVert_X$이므로 같은 $\lVert \cdot \rVert_X$로 $\mathbb{R}$ 위의 노름공간이다. 노름이 정하는 거리가 그대로이므로 이 노름공간도 가분이다. $M$은 그 부분공간이고, $u(m) = \operatorname{Re} f(m)$으로 정한 $u : M \to \mathbb{R}$는 $\mathbb{R}$-선형이며 $|u(m)| \le |f(m)| \le \lVert f \rVert_{\mathrm{op}} \lVert m \rVert_X$이다. 앞의 경우에 의해 $u$를 연장하고 모든 $x \in X$에서 $|U(x)| \le \lVert f \rVert_{\mathrm{op}} \lVert x \rVert_X$인 $\mathbb{R}$-선형사상 $U : X \to \mathbb{R}$가 있다. $x \in X$에 대하여
$$
F(x) = U(x) - i\, U(ix)
$$
로 둔다(오른쪽의 실수는 복소수로 읽는다). $F$는 덧셈을 지키고 실수배를 지킨다. 또
$$
\begin{aligned}
F(ix) &= U(ix) - i\, U(-x) \\
&= i\,\bigl(U(x) - i\, U(ix)\bigr) \\
&= i\, F(x)
\end{aligned}
$$
이므로 실수 $a$, $b$에 대하여 $F((a + bi)x) = a F(x) + b F(ix) = (a + bi) F(x)$이다. 곧 $F$는 $\mathbb{C}$-선형이다.

$m \in M$이면 $f(im) = i f(m)$의 실수부는 $-\operatorname{Im} f(m)$이므로 $U(im) = u(im) = -\operatorname{Im} f(m)$이고, $F(m) = \operatorname{Re} f(m) + i \operatorname{Im} f(m) = f(m)$이다.

$x \in X$라 하자. $F(x) = 0$이면 $|F(x)| \le \lVert f \rVert_{\mathrm{op}} \lVert x \rVert_X$이다. $F(x) \ne 0$이면 $\beta = |F(x)|^{-1}\, \overline{F(x)}$는 $|\beta| = 1$이고 $F(\beta x) = \beta F(x) = |F(x)|$이다. 이 수는 실수이고 $F$의 실수부는 $U$이므로
$$
\begin{aligned}
|F(x)| = U(\beta x) &\le \lVert f \rVert_{\mathrm{op}} \lVert \beta x \rVert_X \\
&= \lVert f \rVert_{\mathrm{op}} \lVert x \rVert_X
\end{aligned}
$$
이다. 따라서 $\lVert F \rVert_{\mathrm{op}} \le \lVert f \rVert_{\mathrm{op}}$이다.

**(3).** (i) $M_x = \{\beta x : \beta \in \mathbb{K}\}$는 $X$의 부분공간이다. $x \ne 0_X$이므로 $M_x$의 원소를 $\beta x$로 쓸 때 $\beta$는 하나로 정해지고, $f_x(\beta x) = \beta\, \lVert x \rVert_X$로 정한 $f_x$는 선형이다. 모든 $y \in M_x$에서 $|f_x(y)| = \lVert y \rVert_X$이고 $M_x \ne \{0_X\}$이므로 유계 작용소와 작용소 노름의 (4)에 의해 $\lVert f_x \rVert_{\mathrm{op}} = 1$이다. (2)의 연장이 $\varphi$이다.

(ii) $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이면 기본 어림에 의해 $|\varphi(x)| \le \lVert x \rVert_X$이다. $x \ne 0_X$이면 (i)의 $\varphi$에서, $x = 0_X$이면 $o$에서 등호가 성립한다.

(iii) 첫 문장은 (i)에서 나온다. 둘째 문장은 첫 문장을 $x - x' \ne 0_X$에 쓴 것이다.

**(4).** (i) [[distance-to-a-set|점과 집합 사이의 거리]]의 (1)에 의해 $v \notin M$이다. $N = \{m + \beta v : m \in M,\ \beta \in \mathbb{K}\}$는 부분공간이다. $v \notin M$이므로 $N$의 원소를 $m + \beta v$로 쓰는 방법은 하나이고, $h(m + \beta v) = \beta \delta$로 정한 $h : N \to \mathbb{K}$는 선형이다. $\beta \ne 0$이면 $-\beta^{-1}m \in M$이므로
$$
\begin{aligned}
&\lVert m + \beta v \rVert_X \\
&\quad = |\beta|\, \lVert v - (-\beta^{-1} m) \rVert_X \\
&\quad \ge |\beta|\, \delta = |h(m + \beta v)|
\end{aligned}
$$
이고, $\beta = 0$이면 $h(m) = 0$이다. 따라서 $\lVert h \rVert_{\mathrm{op}} \le 1$이다. $\varepsilon > 0$이면 같은 항목의 (2)에 의해 $\lVert v - m \rVert_X < \delta + \varepsilon$인 $m \in M$이 있고
$$
\begin{aligned}
\delta = |h(v - m)| &\le \lVert h \rVert_{\mathrm{op}} \lVert v - m \rVert_X \\
&\le \lVert h \rVert_{\mathrm{op}} (\delta + \varepsilon)
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $\lVert h \rVert_{\mathrm{op}} \ge 1$이다. $h$에 (2)를 써서 얻은 연장이 $\varphi$이다.

(ii) $\varphi|_M = o$이면 $M \subseteq \operatorname{Ker} \varphi$이고, $\operatorname{Ker} \varphi$는 닫힌집합이므로(유계 작용소와 작용소 노름의 (5)) $\overline{M} \subseteq \operatorname{Ker} \varphi$이다. 거꾸로 $v \notin \overline{M}$이면 점과 집합 사이의 거리의 (4)에 의해 $\operatorname{dist}(v, M) > 0$이고, (i)의 $\varphi$는 $\varphi|_M = o$이고 $\varphi(v) \ne 0$이다.

(iii) $M$이 조밀하고 $\varphi|_M = o$이면 (ii)에 의해 모든 $v$에서 $\varphi(v) = 0$이다. 거꾸로 그런 $\varphi$가 $o$뿐이면 (ii)에 의해 모든 $v \in X$가 $\overline{M}$에 속한다.

**(5).** 유계 작용소의 공간의 (3)에 의해 $Jx \in \mathscr{L}(Z, \mathbb{K})$이다. $(J(\beta x + x'))(\varphi) = \beta \varphi(x) + \varphi(x')$이므로 $J$는 선형이다. $\lVert Jx \rVert_{\mathrm{op}}$는 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$인 $\varphi$에서의 $|\varphi(x)|$의 상한이고, (3)의 (ii)에 의해 $\lVert x \rVert_X$이다.
:::

## 예시와 반례

:::example[연장이 여럿인 경우]
$X = \mathbb{R}^2$에 [[lp-space-on-a-set|노름]] $\lVert (x_1, x_2) \rVert_{\ell^1} = |x_1| + |x_2|$를 주고, $M = \{(t, 0) : t \in \mathbb{R}\}$, $f(t, 0) = t$로 둡시다. $\lVert f \rVert_{\mathrm{op}} = 1$입니다. $f$의 선형인 연장은 $F_b(x_1, x_2) = x_1 + b x_2$이고 그 노름은 $\max\{1, |b|\}$입니다. 그래서 $|b| \le 1$인 모든 $b$가 노름을 지키는 연장을 줍니다.

(1)의 식은 이 가운데 하나를 정합니다. $v = (0, 1)$이면 $\alpha$는 $t - (|t| + 1)$의 상한이고 그 값은 $-1$입니다. 곧 $F_{-1}$입니다. 앞에서 말한 닫힌구간은 $[-1, 1]$이고, $\alpha$는 그 왼쪽 끝입니다.
:::

:::example[연속함수의 공간에서 노름을 재는 범함수]
$X = C([0, 1], \mathbb{K})$에 고른 노름을 주고 $g \ne 0$이라 합시다. $\lVert g \rVert_\infty = |g(t_0)|$인 $t_0$이 있습니다([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5)의 (i)). $\beta = |g(t_0)|^{-1}\, \overline{g(t_0)}$에 대하여 $\varphi(h) = \beta h(t_0)$은 $|\varphi(h)| \le \lVert h \rVert_\infty$이고 $\varphi(g) = \lVert g \rVert_\infty$입니다. (3)의 (i)이 말하는 범함수를 정리 없이 식으로 썼습니다. 정리의 뜻은 공간이 어떻게 생겼는지 몰라도 이런 범함수가 있다는 데 있습니다.
:::

:::counterexample[유계가 아닌 범함수]
$X = C([0, 1], \mathbb{R})$에 고른 노름을 주고, 다항식으로 주어지는 함수 전체를 $M$이라 합시다. $f(p) = p'(1)$은 $M$ 위의 선형사상입니다. $p(t) = t^n$은 노름이 $1$이고 $f(p) = n$이므로 $f$는 유계가 아닙니다. $F|_M = f$인 유계 범함수 $F$가 있으면 그 제한 $f$도 유계여야 하므로 그런 $F$는 없습니다. (2)에서 $f$가 유계라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$M$이 $X$에서 조밀하면 (2)의 연장은 하나뿐인가?]
그렇습니다. 연속인 두 연장은 조밀한 부분집합에서 같으므로 전체에서 같습니다([[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (1)). $M$이 조밀하지 않으면 위의 예처럼 여럿일 수 있습니다.
:::

:::check[(4)의 (i)에서 $\delta = 0$이면 왜 안 되는가?]
$M$이 조밀하고 $X \ne \{0_X\}$인 경우를 봅시다. 모든 $v$에서 $\delta = 0$이고, (iii)에 의해 $\varphi|_M = o$인 유계 범함수는 $o$뿐이므로 $\lVert \varphi \rVert_{\mathrm{op}} = 1$일 수 없습니다. $\delta > 0$이면 $v \ne 0_X$이고 $v \notin \overline{M}$이라서 이런 일이 생기지 않습니다.
:::
