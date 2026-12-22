---
title: 거듭한 세분의 메시
title_en: Mesh of the Iterated Barycentric Subdivision
aliases: [세분의 메시, 메시가 0 으로 간다, 세분의 축소율, mesh of a subdivision, mesh size]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 공집합이 아닌 단체 복합체 K 를 N 번 무게중심 세분하고 실현을 K 의 실현 위에 겹쳤을 때, 작은 조각들의 지름의 최댓값을 N 번 세분의 메시라 한다. K 의 차원이 d 이면 한 번 더 세분할 때 메시는 d/(d + 1) 배 이하로 줄고, 따라서 N 이 커지면 메시는 얼마든지 작아진다.
requires: [subset, injective-surjective-bijective, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, order-properties-of-reals, square-root-exists, power-of-a-real-number, upper-bound-and-supremum, maximum-of-finite-set, limit-of-sequence, geometric-sequence-limit, standard-basis, norm-in-inner-product-space, euclidean-metric-on-rn, compact-metric-closed-and-bounded, diameter, abstract-simplicial-complex, geometric-simplex, geometric-realization, code-of-a-finite-set-of-integers, barycentric-subdivision, diameter-of-a-geometric-simplex, iterated-barycentric-subdivision]
sources:
  - ref: ivanov-alexander-sperner
    loc: "A.1. Barycentric subdivisions, 소제목 Barycentric subdivisions 의 둘째 Lemma 와 소제목 Iterated barycentric subdivisions, p. 49; 6. Homology groups and their topological invariance, 소제목 Barycentric subdivisions, p. 26"
    checked: original
    note: "둘째 Lemma 는 n-단체의 무게중심 세분의 모든 단체의 지름이 원래 지름의 n/(n + 1) 배 이하라는 것이고, 증명은 두 꼭짓점이 한쪽이 다른 쪽의 면인 두 면의 무게중심이라는 데서 출발한다. (4)의 증명이 같은 길을 따른다. p. 26 은 세분을 거듭하면 모든 단체의 지름이 ε 보다 작은 세분을 만들 수 있다고 적는다. p. 49 의 Iterated barycentric subdivisions 는 b⁰S = S, bⁱS = b(bⁱ⁻¹S) 로 두고 n/(n + 1) < 1 에서 bⁱS 의 단체의 지름이 'for all sufficiently big i' 에서 ε 보다 작다고 적는다. (6)이 이것이다."
  - ref: mishra-subdivision
    loc: "3절 Barycentric subdivision of complex, Theorem 3.4, p.12"
    checked: original
    note: "출처는 유한 단체 복합체와 그 실현 위의 거리, ε > 0 에 대하여 Bsd^N(K) 의 모든 단체의 지름이 ε 보다 작은 N 이 있다고 진술한다. 증명은 mesh(L) 을 단체의 지름의 최댓값으로 정하고 c = n/(n + 1) 에서 mesh Bsd^m(K) ≤ c^m mesh(K) 를 쓰는 것으로, (4)–(6)과 같은 차례이다. 축소율 n/(n + 1) 은 'A standard estimate shows that' 로 적고, 까닭으로 세분한 단체의 꼭짓점이 원래 단체의 꼭짓점들의 평균이고 평균을 거듭하면 거리가 그 비율로 준다는 한 문장을 적으며, 계산은 적지 않는다. 진술은 실현 위의 주어진 거리로 말하지만 축소율은 유클리드 공간 안의 단체에서 말하고, 이 항목은 ℝⁿ 의 유클리드 거리로만 말한다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Definition 3.6, p.5; 그 뒤의 두 문단, p.6"
    checked: original
    note: "출처는 세분 X′ 의 기하적 단체들이 |X| 에서 갖는 상의 지름의 상한을 mesh size Mesh(X′) 이라 한다. 이 항목의 정의가 이것이다. 이 수가 X′ 의 1-단체의 두 꼭짓점 사이의 거리의 상한과 같다는 것이 (1)이고, X′ = X 이면 √2 라는 것이 (3)이다. 출처는 무게중심 세분의 mesh size 가 1 이하라고 적는데, '첫 세분의 메시' 의 값 √(d/(d + 1)) 이 이것을 확인해 준다. 출처는 n 번 거듭한 세분의 mesh size 가 1/√(2^{n−1}) 이하라고도 적는다. '모든 차원에 통하는 축소율 1/√2' 의 계산에서 차원 7 인 단체의 두 번 세분의 메시는 √(9463/17920) 이상이고 이것은 1/√2 보다 크므로, 이 어림은 n = 2, 차원 7 에서 성립하지 않는다. 이 항목은 차원에 딸린 축소율 d/(d + 1) 을 쓴다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Figure 4.1.7 앞의 문단, p.65"
    checked: original
    note: "출처는 세분을 이어 가면 'we can make the simplices in K as small as we want' 라고 적고, 증명은 적지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 그 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이다. $N$번 세분 $\operatorname{Sd}^N K$, 함수 $u_N$, 위상동형사상 $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것이다. $\mathbb{R}^{n_K}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $\lVert x - y \rVert$를 주고, 유계와 지름 $\operatorname{diam}$은 [[diameter]]의 것이며, 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

$K$는 공집합이 아닌 단체 복합체이고 $d$는 $K$의 차원이며, $N$은 $0$ 이상인 정수이다.

**세분의 메시.** 모든 $s \in \operatorname{Sd}^N K$에서 $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$는 공집합이 아니고 유계이며, 그 지름들의 최댓값
$$
\begin{aligned}
\max\{&\operatorname{diam} \beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s) : \\
&s \in \operatorname{Sd}^N K\}
\end{aligned}
$$
이 있다. 이 수를 $K$의 **$N$번 세분의 메시**(mesh)라 한다. 이 항목 안에서는 이 수를 $h_N$으로 쓴다. 구간의 분할의 메시와는 다른 것이다.

다음이 성립한다.

1. (꼭짓점으로 재기) $h_N$은 $s \in \operatorname{Sd}^N K$이고 $w, w' \in s$인 모든 $s$, $w$, $w'$에 걸친 $\lVert u_N(w) - u_N(w') \rVert$의 최댓값이다.
2. (한 조각의 두 점) $s \in \operatorname{Sd}^N K$이고 $x, x' \in \beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$이면 $\lVert x - x' \rVert \le h_N$이다.
3. (세분하기 전과 차원이 $0$인 경우) $d = 0$이면 모든 $N$에서 $h_N = 0$이다. $d \ge 1$이면 $h_0 = \sqrt{2}$이고 모든 $N$에서 $h_N > 0$이다.
4. (한 번 더 세분하기)
   $$
   h_{N+1} \le \frac{d}{d + 1}\, h_N
   $$
   이다. 특히 $h_{N+1} \le h_N$이다.
5. (거듭한 어림) $d \ge 1$이면
   $$
   h_N \le \Bigl(\frac{d}{d + 1}\Bigr)^{N} \sqrt{2}
   $$
   이다.
6. (메시는 얼마든지 작아진다) 모든 실수 $\varepsilon > 0$에 대하여 정수 $N_0 \ge 0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 $h_N < \varepsilon$이다.
:::

:::english
Let $K$ be a nonempty simplicial complex of dimension $d$ and let $N \ge 0$ be an integer. For every $s \in \operatorname{Sd}^N K$ the set $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$ is nonempty and bounded, and the diameters of these sets have a maximum. This number is called the *mesh* of the $N$-fold subdivision of $K$; within this entry it is written $h_N$. It is different from the mesh of a partition of an interval.

1. (Measuring at vertices) $h_N$ is the maximum of $\lVert u_N(w) - u_N(w') \rVert$ over all $s \in \operatorname{Sd}^N K$ and $w, w' \in s$.
2. (Two points of one piece) If $s \in \operatorname{Sd}^N K$ and $x, x' \in \beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$, then $\lVert x - x' \rVert \le h_N$.
3. (Before subdividing, and dimension $0$) If $d = 0$, then $h_N = 0$ for all $N$. If $d \ge 1$, then $h_0 = \sqrt{2}$ and $h_N > 0$ for all $N$.
4. (One more subdivision) $h_{N+1} \le \frac{d}{d+1} h_N$. In particular, $h_{N+1} \le h_N$.
5. (Iterated estimate) If $d \ge 1$, then $h_N \le \bigl(\frac{d}{d+1}\bigr)^N \sqrt{2}$.
6. (The mesh becomes arbitrarily small) For every real $\varepsilon > 0$ there is an integer $N_0 \ge 0$ such that $h_N < \varepsilon$ for all integers $N \ge N_0$.
:::

## 직관

메시는 가장 큰 조각의 크기입니다. 조각은 꼭짓점들의 볼록 껍질이므로, 크기를 재려면 꼭짓점 사이의 거리만 보면 됩니다.

세분한 조각의 두 꼭짓점은 앞 단계 조각의 두 면의 무게중심이고, 한 면이 다른 면을 품습니다. 작은 면의 꼭짓점들에서 큰 면의 무게중심까지 가는 거리를 생각해 봅시다. 무게중심은 꼭짓점들의 평균이고 그 평균에는 출발한 꼭짓점 자신도 들어 있습니다. 자기 자신까지의 거리는 $0$이므로, 큰 면의 꼭짓점이 $k$개이면 평균 거리는 지름의 $(k - 1)/k$배를 넘지 못합니다. $k$는 차원 $d$로 막혀 있어서 $d + 1$ 이하이고, 그래서 한 단계마다 메시는 $d/(d + 1)$배 이하가 됩니다.

이 비율이 $1$보다 작다는 것이 중요합니다. 단계마다 줄어들기만 하고 비율이 $1$에 다가간다면 메시가 $0$으로 가지 않을 수도 있습니다. 여기서는 세분해도 차원이 그대로이므로 같은 비율을 몇 번이고 쓸 수 있습니다.

## 증명

:::idea
조각의 지름은 꼭짓점 사이의 거리의 최댓값이다. $\operatorname{Sd}^{N+1} K$의 한 단체의 두 꼭짓점은 $\operatorname{Sd}^N K$의 단체 $t \subseteq t'$의 번호이고, $u_{N+1}$은 이것들을 $\{u_N(z) : z \in t\}$와 $\{u_N(z) : z \in t'\}$의 무게중심으로 보낸다. 두 무게중심 사이의 거리의 어림이 (4)를 준다. (5)는 귀납이고 (6)은 $1$보다 작은 양수의 거듭제곱이 $0$으로 수렴한다는 것이다.
:::

:::hint
$\operatorname{Sd}^{N+1} K$의 단체 $s$의 두 원소 $c(t)$, $c(t')$에서 $t$와 $t'$은 어떤 관계입니까?
:::

:::hint
$|t'| \le d + 1$이고 $\{u_N(z) : z \in t'\}$의 지름은 $h_N$ 이하입니다. [[diameter-of-a-geometric-simplex|볼록 껍질의 지름과 무게중심]]의 (4)를 쓰십시오.
:::

:::proof
"거듭 세분 (1)"처럼 쓴 것은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 번호, "지름 (1)"처럼 쓴 것은 [[diameter-of-a-geometric-simplex|볼록 껍질의 지름과 무게중심]]의 번호이다. $s \in \operatorname{Sd}^N K$에 대하여 $A_s = \{u_N(w) : w \in s\}$로 둔다. 거듭 세분 (4)의 (i)에 의해 $|A_s| = |s| \ge 1$이고 $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s) = \operatorname{conv} A_s$이다.

**메시가 있다는 것.** 지름 (2)에 의해 $\operatorname{conv} A_s$는 유계이고, $A_s$를 품으므로 공집합이 아니다. 거듭 세분 (1)의 (ii)에 의해 $\operatorname{Sd}^N K$는 공집합이 아니고, [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 유한집합이다. 따라서 지름들의 집합은 공집합이 아닌 유한집합이고 최댓값을 갖는다.

**(1)의 증명.** 지름 (2)에 의해 $\operatorname{diam} \operatorname{conv} A_s = \max\{\lVert u_N(w) - u_N(w') \rVert : w, w' \in s\}$이다. 그래서 (1)의 거리들은 모두 $h_N$ 이하이고, 지름이 $h_N$인 $s$에서 그 가운데 하나가 $h_N$이다.

**(2)의 증명.** [[diameter|지름]]의 (2)의 (ii)에 의해 $\lVert x - x' \rVert \le \operatorname{diam} \operatorname{conv} A_s \le h_N$이다.

**(3)의 증명.** $d = 0$이면 거듭 세분 (1)의 (ii)에 의해 모든 $s \in \operatorname{Sd}^N K$에서 $|s| = 1$이므로 (1)의 거리는 모두 $0$이고 $h_N = 0$이다. $d \ge 1$이라 하자. $N = 0$이면 $u_0(v) = e_{K,v}$이다. $v, v' \in V(K)$이고 $v \ne v'$이면 [[geometric-realization|기하적 실현]]의 (1)의 (i)에 의해 $e_{K,v}$와 $e_{K,v'}$은 서로 다른 표준기저 벡터이므로, 그 차의 좌표는 하나가 $1$, 하나가 $-1$이고 나머지가 $0$이다. [[norm-in-inner-product-space|노름]]의 (8)에 의해 $\lVert e_{K,v} - e_{K,v'} \rVert = \sqrt{2}$이다. 차원이 $1$ 이상이므로 원소가 둘 이상인 $\sigma \in K$가 있고, (1)에 의해 $h_0 = \sqrt{2}$이다. 거듭 세분 (1)의 (ii)에 의해 $\operatorname{Sd}^N K$의 차원도 $d \ge 1$이므로 서로 다른 $w, w' \in s$를 갖는 $s \in \operatorname{Sd}^N K$가 있고, 거듭 세분 (2)의 (iv)에 의해 $u_N(w) \ne u_N(w')$이므로 $h_N > 0$이다.

**(4)의 증명.** $s \in \operatorname{Sd}^{N+1} K = \operatorname{Sd}(\operatorname{Sd}^N K)$이고 $w, w' \in s$라 하자. (1)에 의해
$$
\lVert u_{N+1}(w) - u_{N+1}(w') \rVert \le \frac{d}{d + 1}\, h_N
$$
을 보이면 된다. [[barycentric-subdivision|무게중심 세분]]의 (2)의 (i)에 의해 $w = c(t)$, $w' = c(t')$인 $t, t' \in \operatorname{Sd}^N K$가 있고 $t \subseteq t'$이거나 $t' \subseteq t$이다. 두 쪽을 바꾸어도 거리는 같으므로 $t \subseteq t'$이라 하자. 거듭 세분 (4)의 (iii)에 의해 $u_{N+1}(w)$는 유한집합 $A_t$의 무게중심이고 $u_{N+1}(w')$은 $A_{t'}$의 무게중심이다. $A_t \subseteq A_{t'}$이고 $A_t \ne \emptyset$이며, 거듭 세분 (1)의 (ii)에 의해 $|A_{t'}| = |t'| \le d + 1$이다. 지름 (4)의 마지막 문장을 $B_0 = A_t$, $B = A = A_{t'}$, $m = d$에 쓰면
$$
\begin{aligned}
&\lVert u_{N+1}(w) - u_{N+1}(w') \rVert \\
&\quad \le \frac{d}{d + 1} \operatorname{diam} A_{t'}
\end{aligned}
$$
이다. 지름 (2)에 의해 $\operatorname{diam} A_{t'} = \operatorname{diam} \operatorname{conv} A_{t'} \le h_N$이고 $d/(d + 1) \ge 0$이므로 원하는 부등식이 나온다. $h_N \ge 0$이고 $d/(d + 1) \le 1$이므로 $h_{N+1} \le h_N$이다.

**(5)의 증명.** $r = d/(d + 1)$로 두고 $N$에 대한 [[mathematical-induction|귀납]]으로 보인다. $N = 0$이면 (3)에 의해 $h_0 = \sqrt{2} = r^0 \sqrt{2}$이다. $h_N \le r^N \sqrt{2}$이면 (4)에 의해 $h_{N+1} \le r h_N \le r^{N+1} \sqrt{2}$이다.

**(6)의 증명.** $d = 0$이면 (3)에 의해 $N_0 = 0$으로 충분하다. $d \ge 1$이면 $0 < r < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 수열 $(r^n)$은 $0$으로 수렴한다. $\varepsilon / \sqrt{2} > 0$에 [[limit-of-sequence|수렴의 정의]]를 쓰면, $n \ge N_0$인 모든 자연수 $n$에서 $r^n < \varepsilon / \sqrt{2}$인 자연수 $N_0$이 있다. $N \ge N_0$이면 (5)에 의해 $h_N \le r^N \sqrt{2} < \varepsilon$이다.

$A_s$와 $r$은 이 증명 안에서만 쓰는 이름이다.
:::

## 예시와 반례

:::example[변 하나의 메시]
$K$의 차원이 $1$이면 (4)의 비율은 $1/2$이고, 이때는 등호가 성립합니다. $\operatorname{Sd}^{N+1} K$의 변의 두 꼭짓점은 $\operatorname{Sd}^N K$의 한 변의 끝점과 그 변의 가운데 점으로 가므로, 변의 길이가 정확히 반으로 줄기 때문입니다. $N = 0$에서 변의 길이는 모두 $\sqrt{2}$이므로 $h_N = \sqrt{2} / 2^N$입니다. 메시를 $1/100$보다 작게 하려면 $2^N > 100\sqrt{2} = 141.4\ldots$이어야 하므로 $N \ge 8$이면 되고 $N = 7$로는 안 됩니다($2^7 = 128$, $2^8 = 256$).
:::

:::example[첫 세분의 메시]
$\sigma, \tau \in K$이고 $\sigma \subseteq \tau$이며 $|\sigma| = i$, $|\tau| = j$라 합시다. $b_{K,\sigma} - b_{K,\tau}$의 좌표는 $\sigma$의 자리 $i$곳에서 $1/i - 1/j$, $\tau - \sigma$의 자리 $j - i$곳에서 $-1/j$, 다른 곳에서 $0$입니다. 그래서
$$
\begin{aligned}
&\lVert b_{K,\sigma} - b_{K,\tau} \rVert^2 \\
&\quad = i \Bigl(\frac1i - \frac1j\Bigr)^2 + \frac{j - i}{j^2} \\
&\quad = \frac1i - \frac1j
\end{aligned}
$$
입니다. $1 \le i \le j \le d + 1$에서 이 값은 $i = 1$, $j = d + 1$일 때 가장 크므로
$$
h_1 = \sqrt{\frac{d}{d + 1}}
$$
입니다. 꽉 찬 삼각형에서는 $\sqrt{2/3} = 0.816\ldots$이고, 이것은 꼭짓점에서 삼각형의 무게중심까지의 거리입니다. (5)가 주는 어림은 $\tfrac23 \sqrt{2} = 0.942\ldots$입니다. 어떤 $d$에서도 $h_1 < 1$입니다.
:::

:::counterexample[삼각형에서도 메시가 절반이 된다고 보기]
$d = 1$일 때처럼 세분할 때마다 메시가 반으로 준다고 생각할 수 있습니다. 꽉 찬 삼각형에서는 $h_1 / h_0 = \sqrt{2/3} / \sqrt{2} = 1/\sqrt{3} = 0.577\ldots$이므로 반보다 큽니다. 변은 정확히 반으로 잘리지만, 꼭짓점에서 무게중심으로 가는 새 변이 그보다 깁니다.
:::

:::counterexample[모든 차원에 통하는 축소율 1/√2]
앞의 예에서 $h_1 / h_0 = \sqrt{d / (2(d + 1))}$은 $d$가 무엇이든 $1/\sqrt{2}$보다 작습니다. 그렇다고 단계마다 $1/\sqrt{2}$배 이하로 줄어드는 것은 아닙니다. $K = \Delta_{\{0, \dots, 7\}}$, 곧 $d = 7$인 꽉 찬 단체를 봅시다. $\tau_i = \{0, \dots, i\}$($0 \le i \le 7$)로 두면 $t = \{c(\tau_0)\}$과 $t' = \{c(\tau_0), \dots, c(\tau_7)\}$은 $\operatorname{Sd} K$의 단체이고 $t \subseteq t'$입니다. 그래서 $u_2(c(t)) = e_{K,0}$과 $u_2(c(t')) = \tfrac18 \sum_{i=0}^{7} b_{K,\tau_i}$ 사이의 거리는 $h_2$ 이하입니다. 뒤의 점의 $j$의 자리 좌표는 $\tfrac18 \sum_{i=j}^{7} \tfrac{1}{i + 1}$이고, 거리의 제곱을 계산하면 $\tfrac{9463}{17920} = 0.528\ldots$입니다. $h_1^2 = \tfrac78$이므로
$$
\frac{h_2}{h_1} \ge \sqrt{\frac{9463}{15680}} = 0.776\ldots
$$
이고, 이것은 $1/\sqrt{2} = 0.707\ldots$보다 큽니다. (4)의 비율 $\tfrac78$은 넘지 않습니다.
:::

## 확인 질문

:::check[비율을 거듭해서 쓸 수 있는 까닭]
(5)의 귀납에서 (4)를 $N$번 쓸 때 비율이 늘 같은 $d/(d + 1)$인 것은 어디에서 나옵니까?

---

(4)의 비율에 들어 있는 $d$는 $\operatorname{Sd}^N K$의 단체의 원소의 개수가 $d + 1$ 이하라는 데서 왔습니다. 거듭한 세분의 차원이 $K$의 차원과 같으므로([[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (1)의 (ii)) 모든 $N$에서 같은 $d$를 쓸 수 있습니다.
:::

:::check[차원이 0인 복합체에서 (5)의 식]
$d = 0$일 때 (5)의 오른쪽 $\bigl(\tfrac{d}{d+1}\bigr)^N \sqrt{2}$는 $N = 0$에서 얼마입니까? 그 경우의 $h_0$과 같습니까?

---

$0^0 = 1$이므로 오른쪽은 $\sqrt{2}$이고 $h_0 = 0$입니다. 부등식 $0 \le \sqrt{2}$는 맞지만 값은 같지 않습니다. $N \ge 1$이면 오른쪽도 $0$입니다. $d = 0$에서는 조각이 모두 점이라서 처음부터 메시가 $0$이므로, (3)이 따로 말하는 것으로 충분합니다.
:::

:::check[삼각형의 메시를 1/10보다 작게]
$K$가 꽉 찬 삼각형일 때 (5)만 써서 $h_N < 1/10$임을 보장하는 $N$을 하나 찾으십시오.

---

$(2/3)^N \sqrt{2} < 1/10$이면 됩니다. $(3/2)^6 = 11.39\ldots$이고 $(3/2)^7 = 17.08\ldots$이며 $10\sqrt{2} = 14.14\ldots$이므로 $N = 7$이면 됩니다. (5)는 위쪽 어림이므로, 더 작은 $N$에서 이미 $h_N < 1/10$일 수도 있습니다.
:::
