---
title: 회로망의 리만–로흐 정리
title_en: The Riemann–Roch Theorem for Networks
aliases: [회로망의 리만-로흐 정리, 그래프의 리만–로흐 정리, 베이커–노린의 정리, Riemann-Roch theorem for graphs, Baker-Norine theorem]
kind: theorem
field: combinatorics
msc: ["05C57", "14T10"]
level: undergrad
summary: 정수 회로망의 칩 배치의 랭크와, 표준 칩 배치에서 그 배치를 뺀 것의 랭크의 차는 칩의 수에서 종수를 빼고 1을 더한 것과 같다. 랭크를 순서가 주는 배치와의 차의 최솟값으로 적으면, 순서를 뒤집는 짝짓기에서 바로 나온다.
requires: [function, injective-surjective-bijective, finite-set, maximum-of-finite-set, sum-over-a-finite-set, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, rank-of-a-chip-configuration, configurations-from-vertex-orders]
proof: full
sources:
  - ref: baker-norine-riemann-roch
    loc: "Theorem 1.12 (p.7), Remark 1.13 (ii) (p.7–8), 2절 Lemma 2.6 (p.10), Theorem 2.2 의 증명의 뒷부분 (p.11), 3.2절의 증명 (p.15–16)"
    checked: original
    note: "출처는 자유 아벨군 위의 동치관계에서 이 등식이 성립할 필요충분조건(Theorem 2.2)을 먼저 증명하고 그래프에서 조건을 확인한다. 여기서는 필요충분조건을 진술하지 않고, 두 최솟값을 견주는 계산만 순서가 주는 배치에 바로 썼다. 출처의 등식에서 r(D) 를 rk ξ, K 를 K_G 로 적는다. Remark 1.13 (ii)는 r(D) = 0 과 |D| 의 원소가 하나뿐이라는 것이 서로 다르다는 예를 든다. 반례 '랭크를 빚 없는 배치의 개수로 바꾼 식'과 같은 생각이다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "7.1절, Theorem 7.1 (p.29–30)"
    checked: original
    note: "같은 정리를 방향이 없는 그래프에 대해 증명 없이 인용한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, 칩 배치, $\deg$는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, "빚을 없앨 수 있다"는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]], 랭크 $\operatorname{rk}$는 [[rank-of-a-chip-configuration|칩 배치의 랭크]], 회로망의 종수 $g$와 표준 칩 배치 $K_G$는 [[configurations-from-vertex-orders|점의 순서가 주는 칩 배치]]의 것이다. $(V, c)$는 정수 회로망이고 $g$는 그 종수라 하자. 모든 칩 배치 $\xi$에 대하여 다음이 성립한다.

1. (리만–로흐 정리)
   $$
   \begin{aligned}
   &\operatorname{rk} \xi - \operatorname{rk}(K_G - \xi) \\
   &\quad = \deg \xi - g + 1
   \end{aligned}
   $$
   이다.
2. (리만의 부등식) $\operatorname{rk} \xi \ge \deg \xi - g$이고, 등호는 정확히 $K_G - \xi$의 빚을 없앨 수 없을 때 성립한다.
:::

:::english
Integral networks $(V, c)$, chip configurations, $\deg$, "the debt can be removed", the rank $\operatorname{rk}$, the genus $g$ and the canonical configuration $K_G$ are as in the earlier items. Let $(V, c)$ be an integral network of genus $g$. For every chip configuration $\xi$ the following hold.

1. (The Riemann–Roch theorem) $\operatorname{rk} \xi - \operatorname{rk}(K_G - \xi) = \deg \xi - g + 1$.
2. (Riemann's inequality) $\operatorname{rk} \xi \ge \deg \xi - g$, with equality if and only if the debt of $K_G - \xi$ cannot be removed.
:::

## 직관

랭크를 셈하기는 번거롭습니다. 칩을 빼는 방법을 모두 살펴야 하기 때문입니다. 이 정리는 랭크 하나를 몰라도 두 랭크의 차는 칩의 수만으로 정해진다고 말합니다. 한쪽이 쉬우면 다른 쪽도 압니다. 예를 들어 칩이 $2g - 2$개보다 많으면 $K_G - \xi$의 칩의 수가 음수여서 그 랭크가 $-1$이고, $\operatorname{rk} \xi$가 바로 나옵니다.

증명은 저울로 생각할 수 있습니다. $\xi$를 $\nu_o$와 견주어 넘치는 칩의 수와 모자라는 칩의 수를 각각 셉니다. 넘치는 쪽의 최솟값이 $\operatorname{rk} \xi + 1$입니다. 그런데 $\nu_{\bar o} = K_G - \nu_o$이므로 $K_G - \xi$를 $\nu_{\bar o}$와 견주면 넘치는 것과 모자라는 것이 서로 바뀝니다. 넘치는 것에서 모자라는 것을 빼면 언제나 칩의 수의 차 $\deg \xi - (g - 1)$이고, 이것은 어느 순서를 골라도 같습니다. 그래서 두 최솟값의 차도 같은 수입니다.

이름은 콤팩트 리만 곡면의 정리에서 왔습니다. 두 정리의 등식은 모양이 같지만, 이 증명은 곡면이나 곡선의 정리를 쓰지 않습니다.

## 증명

:::idea
$\xi'$과 $o$에 $K_G - \xi'$과 $\bar o$를 짝지으면 두 랭크의 식에 나오는 수의 차가 언제나 $\deg \xi - g + 1$이다.
:::

:::hint
정수 $t$에 대하여 $\max\{t, 0\} - \max\{-t, 0\} = t$입니다.
:::

:::proof
**(1)의 증명.** 점의 순서가 주는 칩 배치의 (n)을 "순서의 (n)"으로 쓴다. 정수 $t$에서 $\max\{t, 0\} - \max\{-t, 0\} = t$이므로, 점마다 써서 더하면 모든 칩 배치 $\zeta$에서
$$
\deg^+ \zeta - \deg^+(-\zeta) = \deg \zeta
$$
이다. $\xi' \sim \xi$이고 $o$가 순서라 하자. 순서의 (3)에 의해
$$
\begin{aligned}
&(K_G - \xi') - \nu_{\bar o} \\
&\quad = \nu_o - \xi' = -(\xi' - \nu_o)
\end{aligned}
$$
이고, 순서의 (1)에 의해 $\deg(\xi' - \nu_o) = \deg \xi - g + 1$이다. 이 수를 $s$라 하면
$$
\begin{aligned}
&\deg^+(\xi' - \nu_o) \\
&\quad = \deg^+\bigl((K_G - \xi') - \nu_{\bar o}\bigr) + s
\end{aligned}
$$
이다. $\xi' \sim \xi$인 것은 정확히 $K_G - \xi' \sim K_G - \xi$일 때이고, $\xi'$에 $K_G - \xi'$을 대응시키는 것과 $o$에 $\bar o$를 대응시키는 것은 각각 두 번 하면 처음으로 돌아온다. 따라서 쌍 $(\xi', o)$가 $\xi' \sim \xi$인 배치와 순서를 모두 지나면 쌍 $(K_G - \xi', \bar o)$는 $K_G - \xi$와 동치인 배치와 순서를 모두 지난다. 순서의 (5)에 의해 왼쪽의 최솟값은 $\operatorname{rk} \xi + 1$이고 $\deg^+((K_G - \xi') - \nu_{\bar o})$의 최솟값은 $\operatorname{rk}(K_G - \xi) + 1$이다. 모든 쌍에서 두 수의 차가 $s$로 같으므로 최솟값의 차도 $s$이다. 곧 $\operatorname{rk} \xi - \operatorname{rk}(K_G - \xi) = s$이다.

**(2)의 증명.** 랭크는 $-1$ 이상이고, $\operatorname{rk}(K_G - \xi) = -1$인 것은 정확히 $K_G - \xi$의 빚을 없앨 수 없을 때이다. (1)에 의해 $\operatorname{rk} \xi = \deg \xi - g + 1 + \operatorname{rk}(K_G - \xi) \ge \deg \xi - g$이고, 등호는 정확히 $\operatorname{rk}(K_G - \xi) = -1$일 때 성립한다.
:::

## 예시와 반례

:::example[점 네 개의 완전그래프에서 한 점에 놓은 칩 두 개]
서로 다른 두 점의 전도도가 모두 $1$인 네 점에서 $\mathrm{e}_c = 6$, $g = 3$이고 $K_G = (1, 1, 1, 1)$입니다. $\xi = (2, 0, 0, 0)$이면 $K_G - \xi = (-1, 1, 1, 1)$이고, 점 $2, 3, 4$를 한꺼번에 발사하면 $(2, 0, 0, 0)$이 됩니다. 곧 $K_G - \xi \sim \xi$입니다. 두 랭크가 같으므로 등식의 왼쪽은 $0$이고, 오른쪽도 $2 - 3 + 1 = 0$입니다.
:::

:::example[칩의 수가 같고 랭크가 다른 두 배치]
$g = 1$인 네 점 사이클에서 $K_G = 0$이고 등식은 $\operatorname{rk} \xi - \operatorname{rk}(-\xi) = \deg \xi$입니다. $\deg \xi = 0$이면 두 랭크가 같다는 것만 알려 줍니다. $\xi = 0$이면 둘 다 $0$이고, $\xi = \chi_1 - \chi_2$이면 둘 다 $-1$입니다. $\mathrm{L}_c f$의 점 $3$, $4$에서의 값이 $0$이면 $f(2) - f(3)$, $f(3) - f(4)$, $f(4) - f(1)$이 모두 같은 정수 $b$이고 점 $1$에서의 값은 $-4b$이므로, $\xi$가 $0$과 동치가 아니기 때문입니다. 두 랭크의 차는 칩의 수로 정해지지만 랭크 하나는 그렇지 않을 수 있습니다.
:::

:::counterexample[랭크를 빚 없는 배치의 개수로 바꾼 식]
$\xi$와 동치인 빚 없는 배치의 개수에서 $1$을 뺀 것을 랭크 대신 쓰면 등식이 깨집니다. 두 점을 변 하나로 이은 회로망에서 $g = 0$, $K_G = (-1, -1)$입니다. $\xi = (2, 0)$과 동치인 빚 없는 배치는 $(2, 0)$, $(1, 1)$, $(0, 2)$로 세 개이고 이 경우에는 $3 - 1 = 2$가 랭크와 같습니다. 그러나 점 세 개를 $1$–$2$–$3$으로 이은 회로망에서는 $g = 0$이고, 칩의 수가 $1$이면 빚 없는 배치가 $3$개라 $2$가 나오지만 (1)이 주는 값은 $1$입니다.
:::

## 확인 질문

:::check[종수가 5 이고 칩이 9개인 배치의 랭크는 얼마인가?]
$\deg(K_G - \xi) = 8 - 9 = -1$이므로 $\operatorname{rk}(K_G - \xi) = -1$이고, (1)에서 $\operatorname{rk} \xi = 9 - 5 + 1 - 1 = 4$입니다. 칩이 어디에 놓였는지와 상관없습니다.
:::

:::check[칩의 수가 g − 1 인 배치와 그 짝 K_G − ξ 의 랭크는 어떤 관계인가?]
$\deg \xi - g + 1 = 0$이므로 두 랭크가 같습니다. 특히 $\xi$의 빚을 없앨 수 있는 것은 정확히 $K_G - \xi$의 빚을 없앨 수 있을 때입니다.
:::
