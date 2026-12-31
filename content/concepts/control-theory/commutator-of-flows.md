---
title: 흐름의 교환자
title_en: Commutator of Two Flows
aliases: [흐름의 교환자 전개, 네 변을 도는 움직임, commutator of flows, asymptotic formula for the Lie bracket]
kind: theorem
field: control-theory
msc: ["93B27", "34A26"]
level: undergrad
summary: 벡터장 X, Y, −X, −Y 를 같은 시간 t 씩 차례로 따라가면 처음 점에서 t² 에 비례하는 만큼 벗어나고, 그 비례 벡터가 리 괄호이다.
requires: [lie-bracket-of-vector-fields, equilibrium-and-stability, flow-of-an-autonomous-system, differentiable-dependence-on-initial-values, rules-for-k-times-continuously-differentiable-maps, symmetry-of-mixed-partial-derivatives, taylor-theorem, open-set-in-metric-space, chain-rule-along-a-curve]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.2.3 소절, p.27"
    checked: original
    note: "출처는 같은 차례의 합성에 대한 전개를 증명 없이 적는데, 출처에 인쇄된 이차항의 계수는 t²/2 이다. 이 항목의 괄호는 출처와 같은 식으로 정했고, 증명과 첫 예시의 계산에서 나오는 계수는 t² 이다."
  - ref: simic-geometric-control-theory
    loc: "2절, Theorem 2.2 와 그 위의 정의, p.5; Example 2.8, p.7"
    checked: original
    note: "출처는 두 흐름의 교환자를 괄호의 흐름을 t² 만큼 따라간 점과 견주고, 이차항의 계수는 이 항목과 같다. 출처의 Theorem 2.2 에는 증명이 붙어 있지 않다. 직관에서 네 변을 도는 시간과 벗어난 거리를 견준 것은 같은 쪽 Remark 와 같은 생각이다. Example 2.8 은 셋째 좌표를 다르게 잡은 모형에서 이 전개가 정확한 등식이 되는 것을 보인다."
  - ref: giannotti-spiro-zoppello-chow-rashevskii
    loc: "4.1절, 식 (4.1), p.7"
    checked: original
    note: "출처는 네 흐름의 합성을 두 번 미분한 값의 절반이 괄호라는 식을 적는다. 합성하는 차례가 이 항목과 달라서 Y 를 거꾸로 따라가는 것이 맨 처음이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이며, $X$, $Y$는 $\Omega$ 위의 [[lie-bracket-of-vector-fields|매끄러운 벡터장]]이다. $x$에서 출발한 $x' = X(x)$의 [[equilibrium-and-stability|최대 해]]의 시각 $t$에서의 값을 $\varphi_t(x)$로, $x' = Y(x)$의 것을 $\psi_t(x)$로 쓴다. 최대 해가 시각 $t$에서 정의될 때에만 그 값이 정의된다고 한다. $p \in \Omega$라 하자. 다음이 성립한다.

1. (네 변을 도는 움직임) $\delta > 0$이 있어, $|t| < \delta$인 모든 실수 $t$에서
   $$
   c(t) = \psi_{-t}(\varphi_{-t}(\psi_t(\varphi_t(p))))
   $$
   의 오른쪽 값들이 안쪽부터 차례로 모두 정의된다. $c$는 $(-\delta, \delta)$에서 매끄럽고
   $$
   \begin{gathered}
   c(0) = p, \qquad c'(0) = 0, \\
   c''(0) = 2[X, Y](p)
   \end{gathered}
   $$
   이다.
2. (이차항) 모든 $\varepsilon > 0$에 대하여 $0 < \eta \le \delta$인 $\eta$가 있어, $|t| < \eta$이면
   $$
   \lVert c(t) - p - t^2[X, Y](p) \rVert \le \varepsilon t^2
   $$
   이다.
:::

:::english
Let $n$ be a natural number, $\Omega$ an open subset of $\mathbb{R}^n$ and $X$, $Y$ smooth vector fields on $\Omega$. We write $\varphi_t(x)$ for the value at time $t$ of the maximal solution of $x' = X(x)$ starting at $x$, and $\psi_t(x)$ for that of $x' = Y(x)$. The value is said to be defined only when the maximal solution is defined at time $t$. Let $p \in \Omega$. The following hold.

1. (Going around four sides) There is $\delta > 0$ such that for every real $t$ with $|t| < \delta$ the values on the right of
   $$
   c(t) = \psi_{-t}(\varphi_{-t}(\psi_t(\varphi_t(p))))
   $$
   are all defined, successively from the inside. The curve $c$ is smooth on $(-\delta, \delta)$ and
   $$
   \begin{gathered}
   c(0) = p, \qquad c'(0) = 0, \\
   c''(0) = 2[X, Y](p).
   \end{gathered}
   $$
2. (Second-order term) For every $\varepsilon > 0$ there is $\eta$ with $0 < \eta \le \delta$ such that, if $|t| < \eta$, then
   $$
   \lVert c(t) - p - t^2[X, Y](p) \rVert \le \varepsilon t^2.
   $$
:::

## 직관

동쪽으로 한 걸음, 북쪽으로 한 걸음, 서쪽으로 한 걸음, 남쪽으로 한 걸음 가면 제자리로 돌아옵니다. "동쪽"과 "북쪽"이 자리마다 조금씩 다른 땅에서는 네 변을 돌아도 닫히지 않고 조금 어긋납니다. 걸음의 길이가 $t$이면 어긋난 양은 $t$에 비례하지 않고 $t^2$에 비례하며, 어긋난 방향이 [[lie-bracket-of-vector-fields|벡터장의 리 괄호]]입니다.

어긋남이 $t^2$의 크기라는 것은 값을 치른다는 뜻이기도 합니다. $[X, Y]$ 방향으로 $h$만큼 가려면 걸음의 길이를 $\sqrt{h}$쯤으로 잡아야 하고, 네 변을 도는 데 모두 $4\sqrt{h}$쯤의 시간이 듭니다. $h$가 작을 때 $\sqrt{h}$는 $h$보다 훨씬 큽니다. 좁은 자리에서 차를 옆으로 옮기는 일이 품이 많이 드는 것과 같은 이치입니다.

$t$의 부호를 바꾸어도 $t^2$은 그대로이므로, $-[X, Y]$ 방향으로 가려면 $t$를 음수로 두는 것이 아니라 $X$와 $Y$의 차례를 바꾸어야 합니다. $[Y, X] = -[X, Y]$이기 때문입니다.

## 증명

:::idea
네 시각을 따로따로 변수로 둔 함수의 이계 편도함수를 $0$에서 계산한다. 변수를 둘만 움직이면 흐름 둘의 합성이라 계산이 짧다.
:::

:::hint
$H(s_1, s_2, s_3, s_4) = \psi_{-s_4}(\varphi_{-s_3}(\psi_{s_2}(\varphi_{s_1}(p))))$로 두면 $c(t) = H(t, t, t, t)$이다.
:::

:::hint
$i < j$일 때 $\partial_i\partial_jH(0)$은 먼저 $s_j$로 미분하고 나서 $s_i$로 미분하면 쉽다.
:::

:::proof
**흐름의 매끄러움.** $\varphi_t(x)$가 정의되는 $(t, x)$ 전체의 집합은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (3)의 (ii)에 의해 열린집합이고, $X$가 매끄러우므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (5)에 의해 $\varphi_t(x)$는 그 집합에서 $(t, x)$의 함수로 매끄럽다. $\psi$도 같다.

**(1)** $s = (s_1, s_2, s_3, s_4)$에 대하여
$$
H(s) = \psi_{-s_4}(\varphi_{-s_3}(\psi_{s_2}(\varphi_{s_1}(p))))
$$
라 하자. $s = 0$에서 안쪽부터 모든 값이 정의되고 $p$이다. 위의 정의역들이 열려 있고 흐름이 연속이므로, 안쪽부터 차례로 보면 $H$는 $0$을 품는 어떤 열린집합에서 정의되고 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 매끄럽다. $\delta > 0$을 $|t| < \delta$이면 $(t, t, t, t)$가 이 열린집합에 들도록 잡는다. $c(t) = H(t, t, t, t)$는 $(-\delta, \delta)$에서 매끄럽고 $c(0) = p$이다.

$W^1 = X$, $W^2 = Y$, $W^3 = -X$, $W^4 = -Y$라 하자. 자율 연립 방정식의 흐름의 (6)에 의해 $-X$의 흐름은 $\varphi_{-t}$이고 $-Y$의 흐름은 $\psi_{-t}$이다. 따라서 $H(s)$는 $p$에서 출발해 $W^1, W^2, W^3, W^4$를 차례로 시각 $s_1, s_2, s_3, s_4$만큼 따라간 점이다. 시각이 $0$인 흐름은 점을 움직이지 않는다.

- $s_i$만 움직이고 나머지를 $0$으로 두면 $H$는 $p$에서 출발한 $x' = W^i(x)$의 해이다. 그 도함수는 $W^i(H)$이고 한 번 더 미분하면 $DW^i(H)W^i(H)$이므로
  $$
  \begin{aligned}
  \partial_iH(0) &= W^i(p), \\
  \partial_i\partial_iH(0) &= DW^i(p)W^i(p)
  \end{aligned}
  $$
  이다.
- $i < j$이고 $s_i$, $s_j$만 움직이면, $H$는 $p$에서 $W^i$를 $s_i$만큼 따라간 점 $q(s_i)$에서 출발해 $W^j$를 $s_j$만큼 따라간 점이다. $s_j = 0$에서 $s_j$로 미분한 값은 $W^j(q(s_i))$이고, 이것을 $s_i = 0$에서 미분하면
  $$
  \partial_i\partial_jH(0) = DW^j(p)W^i(p)
  $$
  이다.

[[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)을 $c(t) = H(t, t, t, t)$에 쓰면
$$
\begin{aligned}
c'(0) &= X(p) + Y(p) \\
&\quad - X(p) - Y(p) = 0
\end{aligned}
$$
이다. 같은 법칙을 $c'$에 한 번 더 쓰면 $c''(0)$은 $\partial_i\partial_jH(0)$을 모든 순서쌍 $(i, j)$에 대하여 더한 것이고, [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $i \ne j$인 것은 $i < j$인 것의 두 배이다. $DX(p)X(p)$ 등에서 $p$를 생략하고 쓰면, $i = j$인 넷의 합은
$$
2\,DX\,X + 2\,DY\,Y
$$
이다. $i < j$인 여섯의 합은 $(i, j)$가 $(1, 2)$, $(1, 3)$, $(1, 4)$, $(2, 3)$, $(2, 4)$, $(3, 4)$인 차례로
$$
\begin{aligned}
&DY\,X - DX\,X - DY\,X \\
&\quad - DX\,Y - DY\,Y + DY\,X \\
&= DY\,X - DX\,Y \\
&\quad - DX\,X - DY\,Y
\end{aligned}
$$
이다. 이것의 두 배를 앞의 합에 더하면
$$
\begin{aligned}
c''(0) &= 2\,DY(p)X(p) \\
&\quad - 2\,DX(p)Y(p) \\
&= 2[X, Y](p)
\end{aligned}
$$
이다.

**(2)** $\varepsilon > 0$이라 하자. $c$의 성분 $c_1, \dots, c_n$의 이계도함수는 $0$에서 연속이므로, $0 < \eta \le \delta$를 $|\tau| < \eta$인 모든 $\tau$와 모든 $i$에서
$$
|c_i''(\tau) - c_i''(0)| \le \frac{2\varepsilon}{n}
$$
이도록 잡을 수 있다. $0 < |t| < \eta$라 하자. [[taylor-theorem|테일러 정리]]의 (3)을 $c_i$와 $0$, $t$에 쓰면 $c_i(0) = p_i$, $c_i'(0) = 0$이므로 $0$과 $t$ 사이의 $\tau_i$가 있어 $c_i(t) = p_i + \tfrac{1}{2}t^2c_i''(\tau_i)$이다. $[X, Y](p)$의 $i$번째 성분은 $\tfrac{1}{2}c_i''(0)$이므로
$$
\begin{aligned}
&\bigl|c_i(t) - p_i - t^2[X, Y]_i(p)\bigr| \\
&\quad = \tfrac{1}{2}t^2|c_i''(\tau_i) - c_i''(0)| \le \frac{\varepsilon t^2}{n}
\end{aligned}
$$
이다. 벡터의 노름은 성분의 절댓값의 합 이하이므로 (2)의 부등식이 성립한다. $t = 0$이면 양쪽이 $0$이다.
:::

## 예시와 반례

:::example[전개가 정확히 맞는 경우]
$\mathbb{R}^3$에서 $X(x) = (1, 0, -x_2)$, $Y(x) = (0, 1, x_1)$이라 합시다. $\varphi_t(x) = (x_1 + t, x_2, x_3 - tx_2)$이고 $\psi_t(x) = (x_1, x_2 + t, x_3 + tx_1)$입니다. $p$에서 시작해 셋째 성분만 따라가면 더해지는 양은 차례로 $-tp_2$, $t(p_1 + t)$, $t(p_2 + t)$, $-tp_1$이고 그 합은 $2t^2$입니다. 따라서 $c(t) = p + (0, 0, 2t^2)$이고, 이것은 $p + t^2[X, Y](p)$와 정확히 같습니다.
:::

:::example[선형 벡터장]
$X(x) = Ax$, $Y(x) = Bx$이면 $\varphi_t$와 $\psi_t$는 $tA$와 $tB$의 행렬 지수를 곱하는 사상입니다. (2)는 네 행렬 지수의 곱
$$
\begin{aligned}
&\exp(-tB)\exp(-tA) \\
&\quad \cdot \exp(tB)\exp(tA)
\end{aligned}
$$
를 $p$에 곱한 것이 $p + t^2(BA - AB)p$와 $t^2$보다 작은 크기로만 다르다는 말입니다. $A$와 $B$가 교환하면 이 곱은 모든 $t$에서 단위행렬입니다.
:::

:::counterexample[벗어나는 양은 t 에 비례하지 않는다]
첫 예시에서 $t = \tfrac{1}{10}$이면 네 변을 따라간 시간은 모두 $\tfrac{4}{10}$이지만 벗어난 거리는 $\tfrac{2}{100}$입니다. $t$를 반으로 줄이면 벗어난 거리는 반이 아니라 $4$분의 $1$이 됩니다. $c'(0) = 0$이므로 $c$를 한 번 미분해서는 새 방향이 보이지 않습니다.
:::

## 확인 질문

:::check[X 와 Y 의 차례를 바꾸어 Y, X, −Y, −X 를 차례로 따라가면 어디에 이르는가?]
$p + t^2[Y, X](p)$, 곧 $p - t^2[X, Y](p)$에 $t^2$보다 작은 크기로만 다른 점에 이릅니다. (2)에서 $X$와 $Y$의 이름을 맞바꾸면 됩니다.
:::

:::check[모든 점에서, 그 점에 따라 정해지는 충분히 작은 모든 t 에서 c(t) 가 처음 점으로 돌아오면 리 괄호는 무엇인가?]
$0$입니다. $c(t) = p$이면 (2)의 부등식이 $t^2\lVert [X, Y](p) \rVert \le \varepsilon t^2$이 됩니다. $t \ne 0$으로 두고 나누면 모든 $\varepsilon > 0$에서 $\lVert [X, Y](p) \rVert \le \varepsilon$이므로 $[X, Y](p) = 0$입니다.
:::
