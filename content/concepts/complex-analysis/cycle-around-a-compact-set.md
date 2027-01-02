---
title: 콤팩트 집합을 한 번 감는 닫힌 경로열
title_en: A Cycle Winding Once around a Compact Set
aliases: [콤팩트 집합을 감는 격자 경로, 격자로 만든 경로열, cycle around a compact set, grid cycle]
kind: lemma
field: complex-analysis
msc: ["30E20", "46H30"]
level: grad
summary: 평면의 열린집합 안에 콤팩트 집합이 있으면, 열린집합 안에서 콤팩트 집합을 피해 가며 그 점은 모두 한 번 감고 열린집합 밖의 점은 감지 않는 닫힌 경로열 유한 개가 있다는 정리. 잔 격자의 정사각형들의 둘레를 더하고 상쇄되는 변을 지워 만든다.
requires: [path-in-the-complex-plane, homology-form-of-cauchy-theorem, complex-derivative, complex-plane-as-metric-space, principal-logarithm, primitive-and-path-integral, distance-to-a-set, compact-subsets-of-complex-plane, path-integral]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.2.2 Holomorphic calculus, 식 (6.2.10)의 바로 앞 문단 (p.147)"
    checked: original
    note: "출처는 열린집합 Ω 안에서 스펙트럼의 모든 점을 한 번씩 반시계 방향으로 감는 고리 γ(또는 고리들의 형식적인 합)를 잡는다고 적는다. (1)은 그런 것이 있다는 진술이다. 출처의 그 문단은 있다는 것을 따로 증명하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
경로열, 닫힌 경로열, 선분 경로 $\sigma_{z,w}$와 상은 [[path-in-the-complex-plane|경로]]의 것이고, 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$과 그 상, 감는 수 $W(\boldsymbol{\Gamma}, a)$, 적분 $\int_{\boldsymbol{\Gamma}} f$는 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 것이다. $m = 0$인 빈 열도 허락한다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]와 그 거리위상을 준다.

$U$가 $\mathbb{C}$의 열린집합이고 $S \subseteq U$가 $\mathbb{C}$의 콤팩트 부분집합이라 하자.

1. (감는 열) 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$로서 다음을 모두 만족하는 것이 있다.
   - (i) $\boldsymbol{\Gamma}$의 상은 $U - S$의 부분집합이고, $\boldsymbol{\Gamma}$를 이루는 경로는 모두 선분 경로이다.
   - (ii) $S$의 모든 점 $a$에서 $W(\boldsymbol{\Gamma}, a) = 1$이고, $\mathbb{C} - U$의 모든 점 $a$에서 $W(\boldsymbol{\Gamma}, a) = 0$이다.
   - (iii) $\boldsymbol{\Gamma}$의 상에 들지 않는 모든 복소수 $a$에서 $W(\boldsymbol{\Gamma}, a)$는 $0$이거나 $1$이다.
2. (감긴 점의 집합) 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$가 (1)의 (ii)를 만족하고 상이 $U - S$의 부분집합이라 하자((1)의 (i)의 뒷부분과 (iii)은 가정하지 않는다). $\boldsymbol{\Gamma}$의 상에 들지 않고 $W(\boldsymbol{\Gamma}, a) = 1$인 복소수 $a$ 전체의 집합을 $D$라 하면, $D$는 $\mathbb{C}$의 열린집합이고 $S \subseteq D \subseteq U$이다.
3. (코시 공식) (2)의 $\boldsymbol{\Gamma}$와 $D$, 정칙함수 $f : U \to \mathbb{C}$에 대하여 $\int_{\boldsymbol{\Gamma}} f = 0$이고, 모든 $z \in D$에서
   $$
   f(z) = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\, d\zeta
   $$
   이다.
:::

:::english
Chains of paths, closed chains, segment paths $\sigma_{z,w}$ and images are as in the entry on paths; finite sequences $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$ of closed chains, with their images, winding numbers $W(\boldsymbol{\Gamma}, a)$ and integrals, are as in the entry on the homology form of Cauchy's theorem, and the empty sequence $m = 0$ is allowed. Holomorphic functions are as in the entry on the complex derivative.

Let $U$ be an open subset of $\mathbb{C}$ and let $S \subseteq U$ be compact.

1. (A cycle) There is a finite sequence $\boldsymbol{\Gamma}$ of closed chains such that (i) its image lies in $U - S$ and all its paths are segment paths; (ii) $W(\boldsymbol{\Gamma}, a) = 1$ for every $a \in S$ and $W(\boldsymbol{\Gamma}, a) = 0$ for every $a \in \mathbb{C} - U$; (iii) $W(\boldsymbol{\Gamma}, a)$ is $0$ or $1$ for every complex number $a$ outside the image.
2. (The set of enclosed points) Let $\boldsymbol{\Gamma}$ be a finite sequence of closed chains with image in $U - S$ that satisfies (1)(ii); the second half of (1)(i) and (1)(iii) are not assumed. Let $D$ be the set of all $a$ outside the image with $W(\boldsymbol{\Gamma}, a) = 1$. Then $D$ is open and $S \subseteq D \subseteq U$.
3. (Cauchy's formula) For $\boldsymbol{\Gamma}$ and $D$ as in (2) and a holomorphic $f : U \to \mathbb{C}$, we have $\int_{\boldsymbol{\Gamma}} f = 0$ and $f(z) = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\, d\zeta$ for every $z \in D$.
:::

## 직관

원판 안의 점이라면 조금 큰 원을 그리면 됩니다. 콤팩트 집합 $S$가 여러 조각으로 흩어져 있거나 고리 모양이면 한 개의 원으로는 $U$를 벗어나지 않고 감쌀 수 없습니다. 대신 모눈종이를 씁니다.

칸이 아주 작은 모눈종이를 놓고 $S$와 닿는 칸을 모두 칠합니다. 칠한 칸의 둘레를 각각 반시계 방향으로 돕니다. 이웃한 두 칸이 모두 칠해져 있으면 그 사이의 변은 서로 반대 방향으로 한 번씩 지나가므로 지워도 됩니다. 남은 변은 칠한 칸과 칠하지 않은 칸의 경계이고, $S$와 만날 수 없습니다. 만난다면 양쪽 칸이 모두 칠해졌을 것이기 때문입니다.

남은 변을 따라가면 닫힌 길 몇 개가 됩니다. 꼭짓점마다 들어오는 변과 나가는 변의 수가 같아서 길이 중간에 끊기지 않습니다.

## 증명

:::idea
$S$와 만나는 칸의 둘레를 모두 더한 것과 상쇄되는 변을 지운 것은 적분이 같다. 격자선 밖의 점에서 감는 수는 그 점을 품은 칸이 칠해져 있는지에 따라 $1$이나 $0$이다. 격자선 위의 점은 조금 옮겨서 본다.
:::

:::hint
정사각형의 중심이 $0$일 때 네 변에서 $1/z$의 적분이 모두 같다는 것을 보이라. $i$를 곱하면 한 변이 다음 변으로 간다.
:::

:::hint
남은 변들이 닫힌 길로 나뉜다는 것은, 변을 되풀이하지 않는 가장 긴 길을 잡고 그 끝에서 더 나아갈 수 없는 까닭을 따지면 나온다.
:::

:::proof
**(1).** $S = \emptyset$이면 빈 열이 조건을 만족한다. $S \ne \emptyset$이라 하자.

**정사각형의 둘레.** $\delta > 0$을 실수라 하자. $p = \delta(m + ni)$($m$, $n$은 정수) 꼴의 점을 꼭짓점이라 하고, 꼭짓점 $p$마다 $0 \le x \le \delta$, $0 \le y \le \delta$인 $p + x + yi$ 전체의 집합을 칸 $Q_p$라 한다. 그 둘레를 도는 닫힌 경로열을
$$
\begin{aligned}
\partial Q_p = (&\sigma_{p,\,p+\delta},\ \sigma_{p+\delta,\,p+\delta+\delta i}, \\
&\sigma_{p+\delta+\delta i,\,p+\delta i},\ \sigma_{p+\delta i,\,p})
\end{aligned}
$$
로 둔다. 상에 들지 않는 점 $a$에서 다음이 성립한다.

- $a$가 $Q_p$의 안쪽 점, 곧 $0 < x < \delta$, $0 < y < \delta$인 $p + x + yi$이면 $W(\partial Q_p, a) = 1$이다. 안쪽 점 전체의 집합은 볼록하므로 연결이고 둘레와 만나지 않는다. 그래서 감는 수로 쓴 코시 정리의 (2)의 (i)에 의해 중심 $c$에서만 보면 된다. $h = \delta/2$로 두면 $\partial Q_p$의 둘째 경로는 $t$에서의 값이 $c + \tau(t)$인 경로이고, 여기서 $\tau = \sigma_{h(1-i),\,h(1+i)}$이다. 셋째, 넷째, 첫째 경로는 차례로 $c + i\tau(t)$, $c - \tau(t)$, $c - i\tau(t)$이다. 네 경로에서 $1/(z - c)$의 적분은 모두 $\int_0^1 \tau'(t)/\tau(t)\,dt$로 같다. $\tau$의 점은 실수부가 양수이므로 [[principal-logarithm|주 로그]]의 (2)와 (3), [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (2)에 의해 이 값은
  $$
  \begin{aligned}
  &\operatorname{Log}(h(1 + i)) \\
  &\quad - \operatorname{Log}(h(1 - i)) = \frac{\pi i}{2}
  \end{aligned}
  $$
  이다. 네 배 하면 $2\pi i$이므로 감는 수로 쓴 코시 정리의 (1)의 (i)에 의해 $W(\partial Q_p, c) = 1$이다.
- $a \notin Q_p$이면 $W(\partial Q_p, a) = 0$이다. $a$의 실수부나 허수부가 $Q_p$의 점들의 것보다 모두 크거나 모두 작으므로, $a$에서 축의 방향으로 나가는 반직선 가운데 $Q_p$와 만나지 않는 것이 있다. 이 반직선은 연결이고 절댓값이 얼마든지 큰 점을 가지므로 감는 수로 쓴 코시 정리의 (2)의 (i)과 (ii)에 의해 감는 수는 $0$이다.

**격자의 크기.** $U \ne \mathbb{C}$이면 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 $\operatorname{dist}(z, \mathbb{C} - U)$는 $z \in S$에서 연속이고 양수이므로 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)에 의해 양수인 최솟값 $\rho$를 갖는다. $U = \mathbb{C}$이면 $\rho = 1$로 둔다. $2\delta < \rho$인 $\delta > 0$을 잡는다. $S$와 만나는 칸 전체의 집합을 $\mathcal{F}$라 하자. $S$가 유계이므로 $\mathcal{F}$는 유한집합이다. 한 칸의 두 점 사이의 거리는 $\sqrt{2}\,\delta < \rho$이므로 $\mathcal{F}$의 칸은 모두 $U$에 포함된다.

**남는 변.** 이웃한 두 꼭짓점의 순서쌍 $(z, w)$를 변이라 하고, $(w, z)$를 그 반대 변이라 한다. $(z, w)$가 $\partial Q$의 경로 $\sigma_{z,w}$를 주면 $(z, w)$가 $Q$의 변이라고 한다. 변마다 그것을 변으로 갖는 칸은 정확히 하나, 곧 $z$에서 $w$로 갈 때 왼쪽에 있는 칸이고, 반대 변은 오른쪽에 있는 칸의 변이다. $E$를 $\mathcal{F}$의 칸들의 변 전체의 집합, $E'$을 $E$의 변 가운데 반대 변이 $E$에 없는 것 전체의 집합이라 하자.

$E'$의 변 $(z, w)$의 선분은 $S$와 만나지 않는다. 만나는 점이 있으면 그 점은 오른쪽 칸에도 들고, 따라서 오른쪽 칸도 $\mathcal{F}$에 속하여 반대 변이 $E$에 있게 되기 때문이다.

칸 하나의 네 변을 보면 꼭짓점마다 그리로 들어오는 변의 수와 거기서 나가는 변의 수가 같다. 그러므로 $E$에서도 같고, 서로 반대인 두 변을 함께 지워도 같다. 곧 꼭짓점마다 $E'$에서 들어오는 변과 나가는 변의 수가 같다.

**닫힌 길로 나누기.** 꼭짓점마다 들어오는 변의 수와 나가는 변의 수가 같은 유한한 변의 집합 $G$는, 변을 한 번씩만 쓰는 닫힌 길 유한 개로 나뉜다. $G$의 원소의 개수에 대한 귀납법으로 보인다. $G = \emptyset$이면 길이 없어도 된다. $G \ne \emptyset$이면 $G$의 서로 다른 변을 이어 만든 길 $v_0, v_1, \dots, v_k$($k \ge 1$) 가운데 $k$가 가장 큰 것을 잡는다. $v_k \ne v_0$이면 이 길은 $v_k$로 들어오는 변을 $v_k$에서 나가는 변보다 하나 더 썼다. 따라서 $G$에는 $v_k$에서 나가는 쓰지 않은 변이 있고 길을 늘일 수 있어 모순이다. 그러므로 $v_k = v_0$이다. 이 길의 변을 $G$에서 빼면 남은 집합도 같은 조건을 만족하므로 귀납법의 가정을 쓴다.

$E'$을 이렇게 나눈 닫힌 길마다 변을 선분 경로로 바꾸면 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$를 얻는다. 그 상은 $E'$의 변의 선분의 합집합이므로 $U - S$의 부분집합이다. 이것이 (i)이다.

**감는 수.** $a$가 $\boldsymbol{\Gamma}$의 상에 들지 않는다고 하자. $a$를 품고 $a = p + x + yi$, $0 \le x < \delta$, $0 \le y < \delta$인 칸 $Q_p$가 정확히 하나 있다. 충분히 작은 $\varepsilon > 0$에 대하여 $a' = a + \varepsilon(1 + i)$는 $Q_p$의 안쪽 점이고, 감는 수로 쓴 코시 정리의 (2)의 (i)에 의해 $W(\boldsymbol{\Gamma}, a) = W(\boldsymbol{\Gamma}, a')$이다. $a'$은 어느 칸의 둘레에도 들지 않으므로 $1/(z - a')$은 모든 변의 선분에서 연속이다. 서로 반대인 변의 적분은 [[path-integral|경로 적분]]의 (2)에 의해 상쇄되므로
$$
\begin{aligned}
&2\pi i\, W(\boldsymbol{\Gamma}, a') \\
&\quad = \sum_{(z,w) \in E'} \int_{\sigma_{z,w}} \frac{d\zeta}{\zeta - a'} \\
&\quad = \sum_{(z,w) \in E} \int_{\sigma_{z,w}} \frac{d\zeta}{\zeta - a'} \\
&\quad = 2\pi i \sum_{Q \in \mathcal{F}} W(\partial Q, a')
\end{aligned}
$$
이다. 위에서 본 것에 의해 마지막 합은 $Q_p \in \mathcal{F}$이면 $1$이고 아니면 $0$이다. 이것이 (iii)이다. $a \in S$이면 $a \in Q_p$이므로 $Q_p \in \mathcal{F}$이고 값은 $1$이다. $a \notin U$이면 $\mathcal{F}$의 칸은 모두 $U$에 포함되므로 $Q_p \notin \mathcal{F}$이고 값은 $0$이다. 이것이 (ii)이다.

**(2).** 감는 수로 쓴 코시 정리의 (2)의 (i)에 의해 $D$의 점마다 그 점을 중심으로 하고 $D$에 포함되는 열린 공이 있으므로 $D$는 열린집합이다. $S \subseteq D$는 (ii)의 앞부분이다. $a \notin U$이면 $W(\boldsymbol{\Gamma}, a) = 0$이므로 $a \notin D$이다.

**(3).** 감는 수로 쓴 코시 정리의 (4)와 (3)이다. $D$의 점에서는 감는 수가 $1$이다.
:::

## 예시와 반례

:::example[한 점을 감는 격자 경로]
$S = \{0\}$이고 $U = \mathbb{C}$라 합시다. $0$은 꼭짓점이므로 $S$와 만나는 칸은 네 개이고, 지우고 남은 변은 여덟 개입니다. 이것은 꼭짓점이 $\pm\delta \pm \delta i$인 정사각형의 둘레이고 $0$을 한 번 감습니다. $0$을 품은 네 변이 모두 상쇄되어 사라졌습니다.
:::

:::example[고리 모양의 집합]
$S = \{z : |z| = 1\}$이고 $U = \{z : \frac{1}{2} < |z| < 2\}$라 합시다. $0 \notin U$이므로 $W(\boldsymbol{\Gamma}, 0) = 0$이어야 하고 $S$의 점은 한 번 감아야 합니다. $\gamma_{0,3/2}$와, $\gamma_{0,3/4}$를 거꾸로 도는 경로의 두 항으로 된 열이 조건 (1)의 (ii)를 만족합니다. $|a| = 1$이면 감는 수는 $1 + 0$이고, $|a| \le \frac{1}{2}$이면 $1 - 1$입니다.
:::

:::counterexample[닫힌 경로열 하나로는 안 되는 경우]
앞 예의 $S$와 $U$에서, 상이 $U - S$에 포함되는 닫힌 경로열 $\Gamma$ 하나만으로는 (1)의 (ii)를 만족할 수 없습니다. 상은 연결이므로 $|z| > 1$인 쪽이나 $|z| < 1$인 쪽 가운데 한쪽에만 있습니다. $|z| < 1$인 쪽에 있으면 $S$의 점을 감지 않습니다. $|z| > 1$인 쪽에 있으면 닫힌 단위원판이 상과 만나지 않는 연결집합이므로 $W(\Gamma, 0) = W(\Gamma, 1)$이고, $0$과 $1$에서의 값이 달라야 한다는 것에 어긋납니다. 유한 열을 쓰는 까닭입니다.
:::

## 확인 질문

:::check[격자의 칸을 $S$와 만나는 것이 아니라 $S$에 포함되는 것으로 고르면 무엇이 깨지는가?]
$S$가 한 점이면 포함되는 칸이 없어 빈 열을 얻고, $S$의 점에서 감는 수가 $0$이 됩니다. $S$와 만나는 칸을 모두 골라야 $S$의 점마다 그것을 품은 칸이 전부 뽑히고, 그래서 남는 변이 $S$와 만나지 않습니다.
:::

:::check[$U = \mathbb{C}$이면 $\boldsymbol{\Gamma}$를 원 경로 하나로 잡을 수 있는가?]
그렇습니다. $S$가 유계이므로 $S$의 모든 점에서 $|z| < R$인 $R$가 있고, $\gamma_{0,R}$은 $S$의 점을 모두 한 번 감습니다. $\mathbb{C} - U$는 공집합이므로 다른 조건은 없습니다.
:::
