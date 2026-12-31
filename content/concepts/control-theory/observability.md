---
title: 관측가능성
title_en: Observability
aliases: [관측가능, 관측할 수 없는 부분공간, 구별할 수 없는 상태, 출력 방정식, 관측행렬, observability, observable pair, unobservable subspace, indistinguishable states, output equation]
kind: definition
field: control-theory
msc: ["93B07", "93C05"]
level: undergrad
summary: 상태를 모두 재지 못하고 그 일차결합 몇 개만 출력으로 볼 때, 정해진 시간 동안의 출력에서 처음 상태를 알아낼 수 있는 계를 관측가능하다고 한다. 두 상태의 출력이 같은지는 입력에 상관없고, 구별되지 않는 차이들은 부분공간을 이룬다.
requires: [matrix, linear-control-system, matrix-exponential, subspace, invertible-matrix]
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "4절, 식 (4.1), (4.2), Definition 4.1, Proposition 4.1 (p.15)"
    checked: original
    note: "출처의 정의도 두 처음 상태의 출력을 어떤 시각과 어떤 제어로 구별한다는 것이고, Proposition 4.1 에서 제어를 0으로 둔 조건으로 바꾼다. 출처는 출력이 달라지는 시각을 (0, T]에서 찾고 이 항목은 [0, T]의 출력 전체를 비교하는데, 출력의 차이가 연속이므로 두 뜻은 같다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6장 머리, 식 (6.1), (6.2) (p.106–107)"
    checked: original
    note: "출처는 행렬이 시각에 따라 변하는 계에서, 입력과 출력을 아는 것으로 처음 상태가 정해지는 것을 관측가능의 뜻으로 삼고, 아는 입력의 몫을 출력에서 빼서 입력이 0인 경우로 줄인다. 출력에 입력이 바로 더해지는 항도 있다. 이 항목에는 그 항이 없다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.2절, Remark 7 (p.15)"
    checked: original
    note: "출처는 행렬이 시각에 따라 변하는 계에서, [0, T]에서 본 출력을 주는 처음 상태가 하나뿐일 때 시간 T에 관측가능하다고 정의한다. 상수 행렬의 계에서는 이 항목의 정의와 같은 뜻이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ [[matrix|행렬]]이다. [[linear-control-system|선형 제어계]] $(A, B)$의 제어와 궤적을 쓰고, $\exp(tA)$는 [[matrix-exponential|행렬 지수]]이다. $T$는 양수이다.

**출력.** $x$가 제어 $u$에 대한 $(A, B)$의 궤적일 때, $t$에서의 값이
$$
y(t) = Cx(t)
$$
인 곡선 $y$를 그 궤적의 **출력**(output)이라 한다. $u$와 처음 상태 $x_0$에 대한 $[0, T]$ 위의 궤적의 출력을 $y_{x_0,u}$로 쓴다.

**구별할 수 없는 상태.** $x_0$, $x_0' \in \mathbb{R}^n$이 시간 $T$에 **구별되지 않는다**(indistinguishable)는 것은 $[0, T]$ 위의 모든 제어 $u$에 대하여 $y_{x_0,u} = y_{x_0',u}$라는 뜻이다.

**관측가능.** 시간 $T$에 구별되지 않는 서로 다른 두 상태가 없으면 $(A, C)$가 **시간 $T$에 관측가능하다**고 한다. $(A, C)$가 어떤 양수 $T$에서 시간 $T$에 관측가능하면 $(A, C)$가 **관측가능하다**(observable)고 한다. 아래 (1)에 의해 이것은 $B$와 $m$에 상관없다.

다음이 성립한다. $\mathcal{N}_T$는 모든 $t \in [0, T]$에서 $C\exp(tA)w = 0$인 $w \in \mathbb{R}^n$ 전체의 집합이다.

1. (입력에 상관없다) $x_0$, $x_0' \in \mathbb{R}^n$에 대하여 다음 셋은 서로 같다. (i) $x_0$과 $x_0'$은 시간 $T$에 구별되지 않는다. (ii) $[0, T]$ 위의 어떤 제어 $u$에 대하여 $y_{x_0,u} = y_{x_0',u}$이다. (iii) $x_0 - x_0' \in \mathcal{N}_T$이다.
2. (관측할 수 없는 부분공간) $\mathcal{N}_T$는 $\mathbb{R}^n$의 [[subspace|부분공간]]이고, $(A, C)$가 시간 $T$에 관측가능한 것은 정확히 $\mathcal{N}_T = \{0\}$일 때이다.
3. (시간) $0 < S \le T$이면 $\mathcal{N}_T \subseteq \mathcal{N}_S$이다. 따라서 시간 $S$에 관측가능하면 시간 $T$에도 관측가능하다.
4. (좌표변환) $P$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이면, $(P^{-1}AP, CP)$에 대한 (2)의 부분공간은 $\{P^{-1}w : w \in \mathcal{N}_T\}$이다. 따라서 $(A, C)$가 시간 $T$에 관측가능한 것은 정확히 $(P^{-1}AP, CP)$가 그럴 때이다.
:::

:::english
Let $A$, $B$, $C$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$, and let $T > 0$. The **output** of a trajectory $x$ of $(A, B)$ is the curve $y = Cx$; write $y_{x_0,u}$ for the output on $[0, T]$ belonging to the control $u$ and the initial state $x_0$. Two states $x_0$, $x_0'$ are **indistinguishable** in time $T$ if $y_{x_0,u} = y_{x_0',u}$ for every control $u$ on $[0, T]$. The pair $(A, C)$ is **observable in time $T$** if no two different states are indistinguishable in time $T$, and **observable** if this holds for some $T > 0$.

Let $\mathcal{N}_T$ be the set of all $w \in \mathbb{R}^n$ with $C\exp(tA)w = 0$ for every $t \in [0, T]$.

1. (Independence of the input) The following are equivalent: (i) $x_0$ and $x_0'$ are indistinguishable in time $T$; (ii) $y_{x_0,u} = y_{x_0',u}$ for some control $u$ on $[0, T]$; (iii) $x_0 - x_0' \in \mathcal{N}_T$.
2. (Unobservable subspace) $\mathcal{N}_T$ is a subspace of $\mathbb{R}^n$, and $(A, C)$ is observable in time $T$ exactly when $\mathcal{N}_T = \{0\}$.
3. (Time) If $0 < S \le T$ then $\mathcal{N}_T \subseteq \mathcal{N}_S$; hence observability in time $S$ implies observability in time $T$.
4. (Change of coordinates) If $P$ is an invertible $n \times n$ matrix, the subspace in (2) for $(P^{-1}AP, CP)$ is $\{P^{-1}w : w \in \mathcal{N}_T\}$. Hence $(A, C)$ is observable in time $T$ exactly when $(P^{-1}AP, CP)$ is.
:::

## 직관

냄비 속 음식의 온도를 뚜껑을 열지 않고 알고 싶은데 온도계는 뚜껑에만 붙어 있다고 합시다. 뚜껑의 온도를 한 번 재서는 속을 알 수 없지만, 몇 분 동안 뚜껑의 온도가 어떻게 변하는지를 지켜보면 속이 얼마나 뜨거운지 짐작할 수 있습니다. 보이지 않는 양이 보이는 양의 변화에 흔적을 남기기 때문입니다.

관측가능성은 그 흔적이 충분한지를 묻습니다. 출력 $Cx(t)$의 성분은 상태보다 적을 수 있으므로 한 순간의 값으로는 상태를 정하지 못합니다. 그러나 $[0, T]$ 동안의 출력을 모두 알면 처음 상태가 하나로 정해질 수 있습니다. 처음 상태를 알면 그 뒤의 상태는 입력과 해의 공식으로 모두 정해집니다.

입력은 이 물음에 끼어들지 않습니다. 우리가 넣은 입력이 출력에 보탠 몫은 계산해서 뺄 수 있고, 두 처음 상태에서 그 몫은 똑같습니다. 그래서 관측가능성은 $(A, C)$만의 성질입니다. $\mathcal{N}_T$의 원소는 움직이고 있어도 출력에 전혀 나타나지 않는 상태입니다.

## 성질의 증명

:::idea
같은 제어로 움직인 두 궤적의 차이는 제어가 $0$인 궤적이다. 그래서 두 출력의 차이는 $C\exp(tA)(x_0 - x_0')$이고 여기에 제어가 없다.
:::

:::proof
$u$가 $[0, T]$ 위의 제어이고 $x$, $x'$이 $u$와 각각 $x_0$, $x_0'$에 대한 궤적이라 하자. [[linear-control-system|선형 제어계]]의 (1)에 의해 모든 $t \in [0, T]$에서 $x(t) - x'(t) = \exp(tA)(x_0 - x_0')$이므로
$$
\begin{aligned}
&y_{x_0,u}(t) - y_{x_0',u}(t) \\
&\quad = C\exp(tA)(x_0 - x_0')
\end{aligned}
$$
이다. 이 등식을 (*)라 하자. (*)의 오른쪽에는 $B$와 $u$가 없다.

**(1)** (i)이면 $u = 0$이 제어이므로 (ii)이다. (ii)이면 (*)에 의해 모든 $t \in [0, T]$에서 $C\exp(tA)(x_0 - x_0') = 0$이므로 (iii)이다. (iii)이면 모든 제어 $u$에서 (*)의 오른쪽이 $0$이므로 (i)이다.

**(2)** $0 \in \mathcal{N}_T$이고, $w$, $w' \in \mathcal{N}_T$이고 $\alpha$가 실수이면 $C\exp(tA)(\alpha w + w') = \alpha C\exp(tA)w + C\exp(tA)w' = 0$이므로 $\mathcal{N}_T$는 부분공간이다. (1)에 의해, 시간 $T$에 구별되지 않는 서로 다른 두 상태가 있는 것은 정확히 $0$이 아닌 $w \in \mathcal{N}_T$가 있을 때이다($w$에 대해서는 $x_0 = w$, $x_0' = 0$으로 둔다).

**(3)** $[0, S] \subseteq [0, T]$이므로 $\mathcal{N}_T \subseteq \mathcal{N}_S$이고, 나머지는 (2)에서 나온다.

**(4)** 행렬 지수의 (7)에 의해 $\exp(tP^{-1}AP) = P^{-1}\exp(tA)P$이므로 $CP\exp(tP^{-1}AP)z = C\exp(tA)Pz$이다. 따라서 $z$가 $(P^{-1}AP, CP)$에 대한 부분공간에 드는 것은 정확히 $Pz \in \mathcal{N}_T$일 때이다. 마지막 문장은 (2)에서 나온다.
:::

## 예시와 반례

:::example[위치만 재는 수레]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 상태는 위치 $x_1$과 속도 $x_2$이고 출력은 위치입니다. $\exp(tA) = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$이므로 $C\exp(tA)w = w_1 + tw_2$입니다. 이 값이 $[0, T]$에서 늘 $0$이면 $t = 0$에서 $w_1 = 0$이고 $t = T$에서 $w_2 = 0$입니다. 따라서 모든 양수 $T$에서 시간 $T$에 관측가능합니다. 위치의 변화를 보면 속도를 알 수 있기 때문입니다.
:::

:::counterexample[속도만 재면 위치를 모른다]
같은 $A$에 $C = \begin{pmatrix} 0 & 1 \end{pmatrix}$을 쓰면 $C\exp(tA)w = w_2$입니다. 그래서 모든 $T$에서 $\mathcal{N}_T$는 $e_1$의 배수 전체이고 관측가능하지 않습니다. 속도계만 보아서는 처음에 어디 있었는지를 알 수 없습니다.
:::

:::example[출력이 없는 것과 상태를 모두 재는 것]
$C = O$이면 $\mathcal{N}_T = \mathbb{R}^n$이어서 관측가능하지 않습니다. $C = I_n$이면 $t = 0$의 출력이 처음 상태이므로 $A$가 무엇이든 관측가능합니다.
:::

## 확인 질문

:::check[어떤 제어 하나를 넣었더니 두 처음 상태의 출력이 달랐다. 다른 제어를 넣으면 출력이 같아질 수 있는가?]
없습니다. 두 출력의 차이는 $C\exp(tA)(x_0 - x_0')$이고 제어에 상관없습니다. (1)의 (ii)와 (iii)이 같다는 것이 이 말입니다. 구별을 돕는 특별한 제어는 없습니다.
:::

:::check[$p = 1$이고 $n = 2$이면 출력의 값은 수 하나이고 상태는 수 두 개이다. 그런데도 관측가능할 수 있는 까닭은 무엇인가?]
한 시각의 출력은 수 하나이지만, $[0, T]$의 모든 시각의 출력을 쓰기 때문입니다. 위치만 재는 수레에서 두 시각 $0$과 $T$의 출력 $w_1$과 $w_1 + Tw_2$만으로 이미 $w_1$과 $w_2$가 정해집니다.
:::
