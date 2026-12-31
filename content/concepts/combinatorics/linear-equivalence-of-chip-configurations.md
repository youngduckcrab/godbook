---
title: 칩 배치의 동치와 야코비 군
title_en: Linear Equivalence of Chip Configurations and the Jacobian Group
aliases: [칩 배치의 동치, 선형동치, 그래프의 야코비 군, 야코비 군, 임계군, 모래 더미 군, linear equivalence, Jacobian of a graph, critical group, sandpile group, Picard group of a graph]
kind: definition
field: combinatorics
msc: ["05C57", "05C25"]
level: undergrad
summary: 발사를 되풀이해 서로 옮겨 갈 수 있는 칩 배치를 동치라 한다. 동치인 배치는 칩의 수가 같고, 칩의 수가 0인 배치를 동치로 묶은 것은 그래프의 야코비 군이라는 아벨군이 된다. 칩의 수가 정해진 배치의 동치류는 모두 이 군의 원소와 하나씩 짝지어진다. 빚이 없는 배치로 옮길 수 있다는 말도 정한다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, equivalence-relation, maximum-of-finite-set, sum-over-a-finite-set, group, number-groups, subgroup, left-coset, quotient-group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, first-isomorphism-theorem, weighted-network, chip-configuration-on-a-network]
sources:
  - ref: baker-norine-riemann-roch
    loc: "1.3절, 식 (1.3), (1.5) (p.4), 1.6절 (p.6–7), Remark 1.13 (ii) (p.8), 4.2절 Lemma 4.3 (p.17–18)"
    checked: original
    note: "동치와 야코비 군의 정의는 출처의 것과 같다. (2)는 Lemma 4.3 이며, 출처는 발사와 거두기를 섞은 움직임으로 진술한다. 여기서는 상수를 더해 발사만으로도 된다는 것을 덧붙였다. Remark 1.13 (ii)는 두 점을 변 m개로 이은 그래프에서 표준 배치와 동치인 배치를 모두 적는다. 예시 '두 점과 변 여섯 개'와 같은 생각이다. '빚을 없앨 수 있다'는 출처의 |D| ≠ ∅ 를 말로 적은 것이다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "Definition 2.17 (p.7), 7절 (p.29)"
    checked: original
    note: "출처의 critical group 은 한 점의 좌표를 뺀 정수 격자를 줄인 라플라스 격자로 나눈 군이다. 7절은 모든 점의 칩을 세는 배치의 동치를 주고받기로 말한다. 여기의 야코비 군과 동형이라는 것은 이 강의에서 야코비 군의 위수를 셀 때 보인다."
  - ref: baker-shokrieh-chip-firing
    loc: "2절 (p.4), 4.1절 (p.6–7)"
    checked: original
    note: "출처는 Prin(G)와 Jac(G)를 같은 방법으로 정하고, 동치를 칩을 주고받는 움직임으로 옮겨 갈 수 있다는 말로 읽는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, 칩 배치, $\operatorname{Chip}(V)$, $\operatorname{Chip}^0(V)$, $\deg$, $\mathrm{L}_c$, $\chi_x$, 발사와 거두기는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, 몫군은 [[quotient-group|몫군]]의 것이다. $(V, c)$는 정수 회로망이다.

**동치.** 칩 배치 $\xi$, $\eta$가 **동치**(linearly equivalent)인 것은 정확히 $\xi - \eta = \mathrm{L}_c f$인 함수 $f : V \to \mathbb{Z}$가 있을 때이고, 이것을 $\xi \sim \eta$로 쓴다.

**야코비 군.** $\mathrm{L}_c f$($f : V \to \mathbb{Z}$)의 꼴인 칩 배치 전체의 집합을 $\operatorname{Prin}(V, c)$로 쓴다. 아래 (3)에 의해 이것은 아벨군 $\operatorname{Chip}^0(V)$의 부분군이다. 몫군
$$
\begin{aligned}
&\operatorname{Jac}(V, c) \\
&\quad = \operatorname{Chip}^0(V) / \operatorname{Prin}(V, c)
\end{aligned}
$$
를 $(V, c)$의 **야코비 군**(Jacobian group)이라 하고, 덧셈 표기로 쓴다. $\xi \in \operatorname{Chip}^0(V)$의 잉여류를 $[\xi]$로 쓴다.

**빚을 없앨 수 있다.** 칩 배치 $\xi$에 대하여 $\xi \sim \eta$이고 $\eta \ge 0$인 $\eta$가 있을 때 $\xi$의 **빚을 없앨 수 있다**(equivalent to an effective configuration)고 한다. $\xi \ge 0$이면 $\eta = \xi$로 두어 빚을 없앨 수 있다.

다음이 성립한다.

1. (동치관계) $\sim$은 $\operatorname{Chip}(V)$ 위의 동치관계이다. $\xi \sim \eta$이면 $\deg \xi = \deg \eta$이다. $\xi \sim \xi'$이고 $\eta \sim \eta'$이면 $\xi + \eta \sim \xi' + \eta'$이고 $-\xi \sim -\xi'$이다. $\xi - \eta = \mathrm{L}_c f = \mathrm{L}_c g$이면 $f - g$는 상수함수이다.
2. (발사로 읽기) 칩 배치 $\xi$, $\eta$에 대하여 다음은 서로 같다.
   - (i) $\xi \sim \eta$이다.
   - (ii) $\xi$에서 발사와 거두기를 유한 번($0$번도 된다) 하여 $\eta$에 이를 수 있다.
   - (iii) $\xi$에서 발사만 유한 번 하여 $\eta$에 이를 수 있다.
3. (동치류와 야코비 군) $\operatorname{Prin}(V, c)$는 $\operatorname{Chip}^0(V)$의 부분군이고, $\xi, \eta \in \operatorname{Chip}^0(V)$에서 $[\xi] = [\eta]$인 것은 정확히 $\xi \sim \eta$일 때이다. $q \in V$이고 $d$가 정수이면, 칩의 수가 $d$인 배치 $\xi$의 동치류에 $[\xi - d\chi_q]$를 대응시키는 함수는, 칩의 수가 $d$인 배치의 동치류 전체의 집합에서 $\operatorname{Jac}(V, c)$로 가는 전단사이다.
4. (빚을 없앨 수 있는 배치) $\xi$, $\eta$가 칩 배치라 하자.
   - (i) $\xi \sim \eta$이면, $\xi$의 빚을 없앨 수 있는 것은 정확히 $\eta$의 빚을 없앨 수 있을 때이다.
   - (ii) $\xi$와 $\eta$의 빚을 둘 다 없앨 수 있으면 $\xi + \eta$의 빚도 없앨 수 있다. 특히 $\eta \ge 0$이고 $\xi$의 빚을 없앨 수 있으면 $\xi + \eta$의 빚도 없앨 수 있다.
   - (iii) $\deg \xi < 0$이면 $\xi$의 빚을 없앨 수 없다. $\deg \xi = 0$이면, $\xi$의 빚을 없앨 수 있는 것은 정확히 $\xi \sim 0$일 때이다.
5. (점의 이름 바꾸기) $\varphi : V \to V'$이 전단사이고 $c'(\varphi(x), \varphi(y)) = c(x, y)$이면 $(V', c')$은 정수 회로망이고, $\xi \sim \eta$인 것은 정확히 $(V', c')$에서 $\xi \circ \varphi^{-1} \sim \eta \circ \varphi^{-1}$일 때이다. $\operatorname{Jac}(V, c) \cong \operatorname{Jac}(V', c')$이다.
:::

:::english
Integral networks $(V, c)$, chip configurations, $\operatorname{Chip}(V)$, $\operatorname{Chip}^0(V)$, $\deg$, $\mathrm{L}_c$, $\chi_x$, firing, borrowing and quotient groups are as in the earlier items. Let $(V, c)$ be an integral network.

**Equivalence.** Chip configurations $\xi$ and $\eta$ are **linearly equivalent**, written $\xi \sim \eta$, if and only if there is a function $f : V \to \mathbb{Z}$ with $\xi - \eta = \mathrm{L}_c f$.

**The Jacobian group.** Let $\operatorname{Prin}(V, c)$ be the set of all configurations of the form $\mathrm{L}_c f$ with $f : V \to \mathbb{Z}$. By (3) below it is a subgroup of the abelian group $\operatorname{Chip}^0(V)$. The quotient group $\operatorname{Jac}(V, c) = \operatorname{Chip}^0(V) / \operatorname{Prin}(V, c)$ is called the **Jacobian group** of $(V, c)$ and is written additively. The coset of $\xi \in \operatorname{Chip}^0(V)$ is written $[\xi]$.

**Removing the debt.** We say that the debt of a configuration $\xi$ **can be removed** if there is $\eta$ with $\xi \sim \eta$ and $\eta \ge 0$. If $\xi \ge 0$ this holds with $\eta = \xi$.

The following hold.

1. (Equivalence relation) $\sim$ is an equivalence relation on $\operatorname{Chip}(V)$. If $\xi \sim \eta$ then $\deg \xi = \deg \eta$. If $\xi \sim \xi'$ and $\eta \sim \eta'$ then $\xi + \eta \sim \xi' + \eta'$ and $-\xi \sim -\xi'$. If $\xi - \eta = \mathrm{L}_c f = \mathrm{L}_c g$ then $f - g$ is constant.
2. (In terms of firing) For configurations $\xi$, $\eta$ the following are equivalent.
   - (i) $\xi \sim \eta$.
   - (ii) $\eta$ can be reached from $\xi$ by finitely many (possibly zero) firings and borrowings.
   - (iii) $\eta$ can be reached from $\xi$ by finitely many firings alone.
3. (Classes and the Jacobian) $\operatorname{Prin}(V, c)$ is a subgroup of $\operatorname{Chip}^0(V)$, and for $\xi, \eta \in \operatorname{Chip}^0(V)$ we have $[\xi] = [\eta]$ if and only if $\xi \sim \eta$. If $q \in V$ and $d$ is an integer, then sending the class of a configuration $\xi$ of degree $d$ to $[\xi - d\chi_q]$ gives a bijection from the set of classes of configurations of degree $d$ to $\operatorname{Jac}(V, c)$.
4. (Configurations whose debt can be removed) Let $\xi$, $\eta$ be configurations.
   - (i) If $\xi \sim \eta$, then the debt of $\xi$ can be removed if and only if that of $\eta$ can.
   - (ii) If the debts of $\xi$ and $\eta$ can both be removed, so can that of $\xi + \eta$. In particular, if $\eta \ge 0$ and the debt of $\xi$ can be removed, so can that of $\xi + \eta$.
   - (iii) If $\deg \xi < 0$, the debt of $\xi$ cannot be removed. If $\deg \xi = 0$, the debt of $\xi$ can be removed if and only if $\xi \sim 0$.
5. (Renaming the points) If $\varphi : V \to V'$ is a bijection and $c'(\varphi(x), \varphi(y)) = c(x, y)$, then $(V', c')$ is an integral network, and $\xi \sim \eta$ if and only if $\xi \circ \varphi^{-1} \sim \eta \circ \varphi^{-1}$ in $(V', c')$. Moreover $\operatorname{Jac}(V, c) \cong \operatorname{Jac}(V', c')$.
:::

## 직관

칩 놀이에서 물을 만한 것은 "이 배치에서 저 배치로 갈 수 있는가"입니다. 발사를 어떤 순서로 해도 결과가 같으므로 점마다 몇 번 발사했는지만 적으면 됩니다. 그 횟수가 $f$이고, 갈 수 있는지는 $\xi - \eta$가 $\mathrm{L}_c f$의 꼴인지로 바뀝니다. 거두기는 음수 번 발사한 것이고, 모든 점의 횟수에 같은 수를 더해도 결과가 같으므로 음수를 없앨 수 있습니다. 그래서 발사만으로도 갈 수 있습니다.

칩의 수는 변하지 않으므로 칩의 수가 다른 두 배치는 동치가 아닙니다. 칩의 수가 같아도 동치가 아닐 수 있고, 얼마나 많은 동치류가 있는지를 재는 것이 야코비 군입니다. 두 배치의 차를 보면 칩의 수가 $0$인 배치가 되므로, 칩의 수가 몇이든 동치류의 개수는 같습니다. (3)이 말하는 것입니다.

정수를 $m$의 배수만큼 다른 것끼리 묶어 $\mathbb{Z}_m$을 만드는 것과 견주어 볼 만합니다. 거기서는 $m$을 더하고 빼는 것이 허락된 움직임이고, 여기서는 발사가 허락된 움직임입니다.

## 성질의 증명

:::proof
칩 배치와 칩 발사의 (n)을 "발사의 (n)"으로 쓴다.

**(1)의 증명.** $\xi - \xi = \mathrm{L}_c 0$이고, $\xi - \eta = \mathrm{L}_c f$이면 $\eta - \xi = \mathrm{L}_c(-f)$이며, 여기에 $\eta - \zeta = \mathrm{L}_c g$를 더하면 $\xi - \zeta = \mathrm{L}_c(f + g)$이다(발사의 (2)). 따라서 동치관계이다. $\deg \mathrm{L}_c f = 0$이므로 칩의 수가 같다. $\xi - \xi' = \mathrm{L}_c f$, $\eta - \eta' = \mathrm{L}_c g$이면 두 합의 차는 $\mathrm{L}_c(f + g)$이고 $-\xi + \xi' = \mathrm{L}_c(-f)$이다. $\mathrm{L}_c f = \mathrm{L}_c g$이면 $\mathrm{L}_c(f - g) = 0$이므로 발사의 (3)의 (ii)에 의해 $f - g$는 상수함수이다.

**(2)의 증명.** (iii)이면 (ii)이다. 발사와 거두기 한 번은 배치를 동치인 배치로 바꾸므로 (ii)이면 (1)에 의해 (i)이다. (i)이라 하고 $\xi - \eta = \mathrm{L}_c f$라 하자. $f$의 값의 최솟값을 $m$이라 하고 $g(x) = f(x) - m$으로 두면 $g(x) \ge 0$이고, 발사의 (2)에 의해 $\mathrm{L}_c g = \mathrm{L}_c f$이다. 점 $x$마다 $g(x)$번씩 나오게 $V$의 점을 늘어놓고 차례로 발사하면 발사의 (4)에 의해 $\xi - \mathrm{L}_c g = \eta$가 된다. 따라서 (iii)이다.

**(3)의 증명.** $\operatorname{Prin}(V, c)$는 준동형 $\mathrm{L}_c : \operatorname{Chip}(V) \to \operatorname{Chip}^0(V)$의 상이므로 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)). 아벨군의 부분군은 정규부분군이므로 몫군이 있다. 두 원소의 잉여류가 같은 것은 정확히 그 차가 부분군에 들 때이고([[left-coset|잉여류]]), 이것은 $\xi \sim \eta$이다. $\deg \xi = d$이면 $\xi - d\chi_q$의 칩의 수는 $0$이다. $\deg \xi = \deg \eta = d$일 때 $\xi \sim \eta$인 것은 정확히 $\xi - d\chi_q \sim \eta - d\chi_q$일 때이므로, 진술의 함수는 뜻이 정해지고 단사이다. $\zeta \in \operatorname{Chip}^0(V)$이면 $\zeta + d\chi_q$의 동치류의 값이 $[\zeta]$이므로 전사이다.

**(4)의 증명.** (i)은 $\sim$의 추이성이다. (ii)에서 $\xi \sim \xi' \ge 0$, $\eta \sim \eta' \ge 0$이면 $\xi + \eta \sim \xi' + \eta' \ge 0$이다. $\eta \ge 0$이면 $\eta$의 빚을 없앨 수 있으므로 뒤 문장이 나온다. (iii)에서 $\xi \sim \eta \ge 0$이면 $\deg \xi = \deg \eta \ge 0$이다. $\deg \xi = 0$이면 $0$ 이상인 정수 $\eta(x)$들의 합이 $0$이므로 $\eta = 0$이고 $\xi \sim 0$이다. 거꾸로 $\xi \sim 0$이면 $0 \ge 0$이므로 빚을 없앨 수 있다.

**(5)의 증명.** $(V', c')$은 [[weighted-network|회로망과 전도도]]의 (6)에 의해 연결 회로망이고, 정수 회로망의 나머지 조건은 $c'$의 정의에서 나온다. $f : V \to \mathbb{Z}$이면 합을 $\varphi$로 옮겨([[sum-over-a-finite-set|유한집합 위의 합]]의 (3))
$$
\mathrm{L}_{c'}(f \circ \varphi^{-1}) = (\mathrm{L}_c f) \circ \varphi^{-1}
$$
이다. $\xi$에 $\xi \circ \varphi^{-1}$을 대응시키는 함수 $\Phi$는 칩의 수를 바꾸지 않는 동형사상 $\operatorname{Chip}^0(V) \to \operatorname{Chip}^0(V')$이고, 위의 식에 의해 $\Phi(\operatorname{Prin}(V, c)) = \operatorname{Prin}(V', c')$이다. 따라서 동치가 보존된다. $\Phi$에 몫군으로 가는 표준 준동형을 이어 붙인 것은 전사인 준동형 $\operatorname{Chip}^0(V) \to \operatorname{Jac}(V', c')$이고 그 핵은 $\operatorname{Prin}(V, c)$이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 두 야코비 군은 동형이다.
:::

## 예시와 반례

:::example[두 점과 변 여섯 개]
$V = \{1, 2\}$이고 $c(1, 2) = 6$이라 합시다. $(4, -1)$과 $(-2, 5)$는 $1$을 한 번 발사하면 옮겨 가므로 동치입니다. $(4, -1) \sim (a, b)$인 것은 정확히 $a + b = 3$이고 $a - 4$가 $6$의 배수일 때입니다. $a \equiv 4 \pmod 6$이면서 $0 \le a \le 3$인 정수가 없으므로 $(4, -1)$의 빚은 없앨 수 없습니다. 칩의 수가 양수여도 빚을 없애지 못할 수 있습니다.
:::

:::example[삼각형에서 세 배 하면 0]
$V = \{1, 2, 3\}$이고 서로 다른 두 점의 전도도가 모두 $1$이라 합시다. $f(1) = 1$, $f(2) = -1$, $f(3) = 0$이면 $\mathrm{L}_c f = (3, -3, 0)$입니다. 따라서 $\xi = (1, -1, 0)$은 $3\xi \sim 0$을 만족합니다. $\xi \sim 0$은 아닙니다. 모든 $f$에서
$$
\begin{aligned}
&\mathrm{L}_c f(1) - \mathrm{L}_c f(2) \\
&\quad = 3\bigl(f(1) - f(2)\bigr)
\end{aligned}
$$
은 $3$의 배수인데 $\xi(1) - \xi(2) = 2$이기 때문입니다. $[\xi]$는 야코비 군에서 위수가 $3$인 원소입니다.
:::

:::counterexample[정수가 아닌 횟수를 허락한 경우]
$f$의 값으로 실수를 허락하면 동치가 거칠어집니다. 앞의 삼각형에서 $f = (\tfrac13, -\tfrac13, 0)$이면 $\mathrm{L}_c f = (1, -1, 0)$이 되어 칩 배치 $(1, -1, 0)$과 $0$을 구별하지 못합니다. 발사하는 횟수는 정수여야 합니다.
:::

## 확인 질문

:::check[전도도가 모두 1인 경로 1–2–3 에서 칩의 수가 같은 두 배치는 언제나 동치인가?]
그렇습니다. $\{1\}$을 발사하면 칩 하나가 $1$에서 $2$로, $\{1, 2\}$를 한꺼번에 발사하면 칩 하나가 $2$에서 $3$으로 옮겨 갑니다. 거두기까지 쓰면 이웃한 점 사이에서 칩을 한 개씩 어느 방향으로든 옮길 수 있으므로, 칩의 수가 같으면 서로 옮겨 갈 수 있습니다. 야코비 군은 원소가 하나입니다.
:::

:::check[ξ 와 −ξ 의 빚을 둘 다 없앨 수 있으면 ξ 에 대해 무엇을 알 수 있는가?]
(4)의 (iii)에 의해 $\deg \xi \ge 0$이고 $-\deg \xi \ge 0$이므로 $\deg \xi = 0$입니다. 그러면 같은 번호에 의해 $\xi \sim 0$입니다.
:::
