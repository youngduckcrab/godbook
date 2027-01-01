---
title: 진화적으로 안정한 전략의 점근 안정성
title_en: Asymptotic Stability of Evolutionarily Stable Strategies
aliases: [진화적으로 안정한 전략과 복제자 방정식, 상대 엔트로피와 복제자 방정식, evolutionarily stable states are asymptotically stable, relative entropy along the replicator equation]
kind: theorem
field: mathematical-biology
msc: ["91A22", "92D25", "34D20", "37B25"]
level: undergrad
proof: full
summary: "진화적으로 안정한 전략이 복제자 방정식에서 비율의 집합 안의 점근 안정인 평형점임을 증명한다. 목표 비율에 대한 상대 엔트로피가 해를 따라 줄어드는 것을 쓰며, 안쪽의 진화적으로 안정한 전략으로는 모든 종류가 있는 해가 다 수렴한다는 것과, 역이 성립하지 않는 예도 보인다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, finite-sum-of-reals, derivative-and-monotonicity, natural-logarithm, exponential-function, laws-of-logarithm, limit-at-infinity, limits-of-monotone-functions, matrix, matrix-vector-product, standard-inner-product, open-set-in-metric-space, compact-space, heine-borel-in-rn, matrix-game, symmetric-game-equilibrium, evolutionarily-stable-strategy, evolutionarily-stable-examples, entropy-of-a-finite-distribution, relative-entropy, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, linearization-at-an-equilibrium, planar-equilibrium-types, population-equation-in-product-form, replicator-equation, folk-theorem-of-evolutionary-game-theory]
sources:
  - ref: baez-pollard-relative-entropy
    loc: "2절 식 (5) (p.5), 3절 식 (6)–(8) (p.6), 진화적으로 안정한 상태의 정의와 식 (9), (10) (p.7)"
    checked: original
    note: "출처의 I(q, p) 는 이 항목의 D(x̂ ‖ x) 이고 식 (6)은 (2)의 도함수이다. 이 항목은 x̂ 의 좌표가 양수인 자리에서만 합을 잡아, 좌표 가운데 0 이 있는 경우를 함께 다룬다. 식 (7)은 모든 p 에서 등호를 허용한 부등식이고 (8)은 그때 상대 엔트로피가 커지지 않는다는 것이다. (4)의 가정은 식 (7)을 순부등식으로 바꾼 것이다."
  - ref: hong-pego-lotka-volterra
    loc: "6절 식 (37)과 그 뒤의 문장 (p.22), Example 6.4 (pp.24–25)"
    checked: original
    note: "식 (37)이 (1)의 판정이다. 출처는 진화적으로 안정한 상태가 점근 안정이라는 것과, 행렬이 대칭이 아니면 점근 안정이어도 진화적으로 안정하지 않을 수 있다는 것을 그 자리에서 증명 없이 적는다. Example 6.4 는 안쪽의 진화적으로 안정한 상태가 모든 해를 끌어당긴다는 사실을 증명 없이 쓰며((4)의 (ii)에 해당한다), 진화적으로 안정하지 않은 상태가 좌표를 바꾸면 진화적으로 안정한 상태와 같은 움직임을 갖는 예를 준다. (5)의 행렬은 그 예에서 α = 1, β = 3 인 경우를 옮긴 것이다. 이때 식 (36)의 행렬은 행이 차례로 (0, 0, 0), (0, −1, 1), (3, −3, 0) 이고, 둘째 열에 1 을 더하고 번호의 순서를 뒤집은 다음 셋째 열을 3 으로 나누면 (5)의 행렬이 된다. 진화적으로 안정하지 않은 평형점 (1/3, 1/3, 1/3) 은 (1/5, 1/5, 3/5) 로 옮겨 간다."
  - ref: bratus-replicator-systems
    loc: "1.2절 식 (1.13)–(1.16) (p.10), 2.4절 Definition 2.4.2 (p.49), Corollary 2.4.5의 증명 (p.50)"
    checked: original
    note: "식 (1.13)의 함수는 좌표의 합이 1 인 점에서 상대 엔트로피와 같다. 식 (1.15)는 등호를 허용한 조건이다. Definition 2.4.2 는 (1)의 오른쪽 조건을 정의로 삼는다. Corollary 2.4.5 의 증명은 안쪽의 진화적으로 안정한 상태가 전역에서 안정하다는 것을 알려진 사실로 인용하며, (4)의 (ii)가 그것에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 적분 부등식의 인용을 고치고 예의 선형화를 계산으로 맞추었다. 지휘자가 진술·증명과 반례의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실[[matrix|행렬]]이다. $A$가 정하는 복제자 방정식 $x' = f(x)$, 그 최대 해 $\varphi_x$, $\operatorname{supp} x$, $\operatorname{Mix}_n$과 그 안쪽 점은 [[replicator-equation|복제자 방정식]]의 것이다. $A$가 정하는 두 사람 대칭 게임의 진화적으로 안정한 전략은 [[evolutionarily-stable-strategy|진화적으로 안정한 전략]]의 것이고, "$\operatorname{Mix}_n$ 안에서 안정", "$\operatorname{Mix}_n$ 안에서 점근 안정"은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (5)의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다.

$\hat{x} \in \operatorname{Mix}_n$이라 하고
$$
\begin{aligned}
O = \{&x \in \mathbb{R}^n : \text{모든 } i \in \operatorname{supp} \hat{x} \\
&\text{에서 } 0 < x_i\}
\end{aligned}
$$
라 하자. $O$는 $\hat{x}$를 품는 열린집합이다. $x \in O$에서의 값이
$$
W(x) = \sum_{i \in \operatorname{supp} \hat{x}} \hat{x}_i \ln\frac{\hat{x}_i}{x_i}
$$
인 함수를 $W : O \to \mathbb{R}$라 하자. $x \in \operatorname{Mix}_n \cap O$이면 $W(x)$는 [[relative-entropy|상대 엔트로피]] $\operatorname{D}(\hat{x} \,\|\, x)$이다.

다음이 성립한다.

1. (가까운 비율로 하는 판정) $\hat{x}$가 진화적으로 안정한 것은 정확히 다음을 만족하는 양수 $r$이 있을 때이다. $0 < \lVert x - \hat{x} \rVert < r$인 모든 $x \in \operatorname{Mix}_n$에서
   $$
   \langle x, Ax \rangle < \langle \hat{x}, Ax \rangle
   $$
   이다.
2. (상대 엔트로피의 변화) $W$는 연속미분가능하고, [[derivative-along-solutions|해를 따른 도함수]]는 모든 $x \in O$에서
   $$
   W_f(x) = \langle x, Ax \rangle - \langle \hat{x}, Ax \rangle
   $$
   이다.
3. (점근 안정) $\hat{x}$가 진화적으로 안정하면, $\hat{x}$는 복제자 방정식의 평형점이고 $\operatorname{Mix}_n$ 안에서 점근 안정이다.
4. (넓은 범위의 수렴)
   - (i) $x \ne \hat{x}$인 모든 $x \in \operatorname{Mix}_n$에서 $\langle x, Ax \rangle < \langle \hat{x}, Ax \rangle$라 하자. 그러면 $\operatorname{supp} \hat{x} \subseteq \operatorname{supp} x$인 모든 $x \in \operatorname{Mix}_n$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $\hat{x}$로 수렴한다.
   - (ii) $\hat{x}$가 안쪽 점이고 진화적으로 안정하면 (i)의 가정이 성립한다. 따라서 $\operatorname{Mix}_n$의 모든 안쪽 점 $x$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $\hat{x}$로 수렴한다.
5. ((3)의 역은 성립하지 않는다) $n = 3$이고
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 0 & -2 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \\
   \hat{x} &= \Bigl(\frac{1}{5}, \frac{1}{5}, \frac{3}{5}\Bigr)
   \end{aligned}
   $$
   이면, $\hat{x}$는 복제자 방정식의 평형점이고 $\operatorname{Mix}_3$ 안에서 점근 안정이지만 진화적으로 안정하지 않다.
:::

:::english
Let $n$ be a natural number and let $A$ be a real $n \times n$ matrix. The replicator equation $x' = f(x)$ determined by $A$, its maximal solutions $\varphi_x$, $\operatorname{supp} x$, and $\operatorname{Mix}_n$ with its interior points are those of the entry on the replicator equation. Evolutionarily stable strategies of the symmetric two-player game determined by $A$ are those of the entry on evolutionarily stable strategies, and "stable in $\operatorname{Mix}_n$" and "asymptotically stable in $\operatorname{Mix}_n$" are those of (5) of the entry on population equations in product form. $\langle \cdot, \cdot \rangle$ is the standard inner product.

Let $\hat{x} \in \operatorname{Mix}_n$ and put
$$
\begin{aligned}
O = \{&x \in \mathbb{R}^n : 0 < x_i \text{ for} \\
&\text{every } i \in \operatorname{supp} \hat{x}\}.
\end{aligned}
$$
$O$ is an open set containing $\hat{x}$. Let $W : O \to \mathbb{R}$ be the function whose value at $x \in O$ is
$$
W(x) = \sum_{i \in \operatorname{supp} \hat{x}} \hat{x}_i \ln\frac{\hat{x}_i}{x_i}.
$$
If $x \in \operatorname{Mix}_n \cap O$, then $W(x)$ is the relative entropy $\operatorname{D}(\hat{x} \,\|\, x)$.

The following hold.

1. (A criterion with nearby shares) $\hat{x}$ is evolutionarily stable exactly when there is a positive number $r$ such that for every $x \in \operatorname{Mix}_n$ with $0 < \lVert x - \hat{x} \rVert < r$
   $$
   \langle x, Ax \rangle < \langle \hat{x}, Ax \rangle.
   $$
2. (How the relative entropy changes) $W$ is continuously differentiable, and its derivative along solutions is, at every $x \in O$,
   $$
   W_f(x) = \langle x, Ax \rangle - \langle \hat{x}, Ax \rangle.
   $$
3. (Asymptotic stability) If $\hat{x}$ is evolutionarily stable, then $\hat{x}$ is an equilibrium point of the replicator equation and is asymptotically stable in $\operatorname{Mix}_n$.
4. (Convergence from a large set)
   - (i) Suppose that $\langle x, Ax \rangle < \langle \hat{x}, Ax \rangle$ for every $x \in \operatorname{Mix}_n$ with $x \ne \hat{x}$. Then for every $x \in \operatorname{Mix}_n$ with $\operatorname{supp} \hat{x} \subseteq \operatorname{supp} x$, $\varphi_x(t)$ converges to $\hat{x}$ as $t$ tends to $\infty$.
   - (ii) If $\hat{x}$ is an interior point and is evolutionarily stable, then the hypothesis of (i) holds. Hence for every interior point $x$ of $\operatorname{Mix}_n$, $\varphi_x(t)$ converges to $\hat{x}$ as $t$ tends to $\infty$.
5. (The converse of (3) fails) If $n = 3$ and
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 0 & -2 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \\
   \hat{x} &= \Bigl(\frac{1}{5}, \frac{1}{5}, \frac{3}{5}\Bigr),
   \end{aligned}
   $$
   then $\hat{x}$ is an equilibrium point of the replicator equation and is asymptotically stable in $\operatorname{Mix}_3$, but it is not evolutionarily stable.
:::

## 직관

진화적으로 안정한 전략은 미분방정식 없이 정의되었습니다. 다른 전략을 쓰는 무리가 조금 들어와도 원래의 전략이 그 섞인 상태에서 더 많이 얻는다는 조건입니다. 이 정리는 그 조건이 비율의 움직임에서 무엇을 뜻하는지를 말합니다. 조금 흐트러진 비율이 제자리로 돌아온다는 것입니다.

(1)은 조건을 비율의 말로 옮깁니다. 들어온 무리 $y$와 섞인 양 $\varepsilon$을 따로 말하는 대신, $\hat{x}$에 가까운 비율 $x$ 하나로 말합니다. 그런 $x$에서는 $\hat{x}$대로 섞어 내는 쪽이 지금의 비율대로 섞어 내는 쪽보다 많이 얻습니다.

그러면 무엇이 줄어드는지를 찾으면 됩니다. 복제자 방정식에서 $\ln x_i$의 변화율은 $i$번째 종류의 이득에서 평균 이득을 뺀 것입니다. 이것을 무게 $\hat{x}_i$로 평균 내면 $\hat{x}$의 이득에서 평균 이득을 뺀 것이 됩니다. 곧 $\hat{x}_i\ln x_i$의 합은 (1)의 부등식이 성립하는 동안 늘어납니다. 부호를 바꾸고 $\hat{x}$에서 $0$이 되도록 상수를 더한 것이 상대 엔트로피입니다. 지금의 비율 $x$가 목표 $\hat{x}$에서 얼마나 떨어져 있는지를 재는 수라고 보면 됩니다. 다만 거리는 아닙니다.

(5)는 두 안정이 같은 말이 아님을 보여 줍니다. 그 예에서는 $\hat{x}$의 아무 가까이에도 상대 엔트로피가 커지고 있는 점이 있습니다. 그래도 가까이에서 출발한 해는 결국 $\hat{x}$로 갑니다. 상대 엔트로피가 늘 줄어드는 것은 점근 안정의 충분조건이지 필요조건이 아닙니다.

## 증명

:::idea
목표 비율에 대한 상대 엔트로피를 랴푸노프 함수로 쓴다. 그 해를 따른 도함수의 부호가 바로 진화적으로 안정하다는 조건이다. 역이 거짓인 예는 평면으로 옮겨 선형화로 확인한다.
:::

:::hint
(1)에서 $\hat{x}$에 가까운 $x$를 $(1 - \varepsilon)\hat{x} + \varepsilon y$로 쓰려면 $y = \hat{x} + \frac{1}{\varepsilon}(x - \hat{x})$이어야 한다. $\varepsilon$을 먼저 정하고, $y$의 좌표가 $0$ 이상이 되게 $x$를 가까이 잡는다.
:::

:::hint
(4)의 (i)에서 $W$가 커지지 않으면 $i \in \operatorname{supp} \hat{x}$인 좌표들이 한 양수 이상으로 남는다. ω-극한집합 위에서 $W$가 상수라는 것을 쓴다.
:::

:::hint
(5)에서는 $x_3 = 1 - x_1 - x_2$를 넣어 $x_1$, $x_2$만의 방정식을 만든다.
:::

:::proof
$S = \operatorname{supp} \hat{x}$라 하자. 성장률이 곱해진 방정식의 (5), (6)을 "곱 꼴의 (5)", "곱 꼴의 (6)"이라 하고, $i$번째 성장률을 $g_i(x) = (Ax)_i - \langle x, Ax \rangle$로 쓴다. $S$는 공집합이 아니고 $i \in S$인 $\hat{x}_i$의 합은 $1$이다.

**(1)** $\hat{x}$가 진화적으로 안정하다고 하자. 진화적으로 안정한 전략의 (4)의 $0 < \varepsilon_0 \le 1$을 잡고 $\varepsilon = \frac{1}{2}\varepsilon_0$이라 하자. $i \in S$인 $\hat{x}_i$ 가운데 가장 작은 것을 $m$이라 하고 $r = \varepsilon m$이라 하자. $x \in \operatorname{Mix}_n$이고 $0 < \lVert x - \hat{x} \rVert < r$이면
$$
y = \hat{x} + \frac{1}{\varepsilon}(x - \hat{x})
$$
의 좌표의 합은 $1$이다. $i \in S$이면 $|x_i - \hat{x}_i| < \varepsilon m$이므로 $y_i > \hat{x}_i - m$이고 오른쪽은 $0$ 이상이다. $i \notin S$이면 $y_i = \frac{1}{\varepsilon}x_i$는 $0$ 이상이다. 따라서 $y \in \operatorname{Mix}_n$이고 $y \ne \hat{x}$이며 $(1 - \varepsilon)\hat{x} + \varepsilon y = x$이다. $\varepsilon < \varepsilon_0$이므로 $\langle y, Ax \rangle < \langle \hat{x}, Ax \rangle$이고
$$
\begin{aligned}
&\langle x, Ax \rangle - \langle \hat{x}, Ax \rangle \\
&\quad = \varepsilon\bigl(\langle y, Ax \rangle - \langle \hat{x}, Ax \rangle\bigr) < 0
\end{aligned}
$$
이다.

거꾸로 그런 $r$이 있다고 하자. $y \in \operatorname{Mix}_n$이고 $y \ne \hat{x}$라 하고, $1$과 $r/\lVert y - \hat{x} \rVert$ 가운데 크지 않은 것을 $\varepsilon_y$라 하자. $0 < \varepsilon < \varepsilon_y$이면 $w = (1 - \varepsilon)\hat{x} + \varepsilon y$는 $\operatorname{Mix}_n$의 점이고 $\lVert w - \hat{x} \rVert = \varepsilon\lVert y - \hat{x} \rVert$는 $0$보다 크고 $r$보다 작다. 따라서
$$
\begin{aligned}
&\varepsilon\bigl(\langle y, Aw \rangle - \langle \hat{x}, Aw \rangle\bigr) \\
&\quad = \langle w, Aw \rangle - \langle \hat{x}, Aw \rangle < 0
\end{aligned}
$$
이고 $\langle y, Aw \rangle < \langle \hat{x}, Aw \rangle$이다. 진화적으로 안정한 전략의 (1)에 의해 그 항목의 조건 (가)나 (나)가 $y$에서 성립한다. $y$는 임의이므로 $\hat{x}$는 진화적으로 안정하다.

**(2)** $O$는 유한 개의 순부등식으로 정해지므로 열린집합이다. $W(x)$는 상수에서 $\hat{x}_i\ln x_i$들을 뺀 것이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 연속미분가능하고, $i \in S$이면 $\partial_iW(x) = -\hat{x}_i/x_i$, $i \notin S$이면 $\partial_iW(x) = 0$이다. 따라서
$$
\begin{aligned}
W_f(x) &= -\sum_{i \in S} \frac{\hat{x}_i}{x_i}\,x_i\,g_i(x) \\
&= -\sum_{i \in S} \hat{x}_i(Ax)_i \\
&\quad + \langle x, Ax \rangle\sum_{i \in S} \hat{x}_i \\
&= \langle x, Ax \rangle - \langle \hat{x}, Ax \rangle
\end{aligned}
$$
이다.

**(3)** 진화적으로 안정한 전략의 (2)의 (i)에 의해 $(\hat{x}, \hat{x})$는 혼합 내시 균형이고, [[folk-theorem-of-evolutionary-game-theory|복제자 방정식의 평형점과 내시 균형]]의 (1)에 의해 $\hat{x}$는 평형점이다. (1)의 $r$을 잡고
$$
\begin{aligned}
O' &= \{x \in O : \lVert x - \hat{x} \rVert < r\}, \\
N &= \operatorname{Mix}_n \cap O'
\end{aligned}
$$
이라 하고 $V = W|_N$이라 하자. $O'$은 $\hat{x}$를 품는 열린집합이다. 상대 엔트로피의 (2)에 의해 $V(\hat{x}) = 0$이고 $x \ne \hat{x}$인 $x \in N$에서 $0 < V(x)$이다. $V$는 연속이다. $\operatorname{Mix}_n$은 닫힌집합이므로 곱 꼴의 (6)의 (v)에 의해 그 (6)의 $r_0$이 있다. (2)와 (1)에 의해 $W_f(\hat{x}) = 0$이고 $x \ne \hat{x}$인 $x \in N$에서 $W_f(x) < 0$이다. 곱 꼴의 (6)의 (iv)와 (iii)에 의해 $\hat{x}$는 $\operatorname{Mix}_n$ 안에서 점근 안정이다.

**(4)** (i) $x \in \operatorname{Mix}_n$이고 $S \subseteq \operatorname{supp} x$라 하자. 복제자 방정식의 (1)에 의해 모든 실수 $t$에서 $\varphi_x(t) \in \operatorname{Mix}_n \cap O$이다. $0 \le t$에서 $v(t) = W(\varphi_x(t))$라 하자. 가정과 (2)에 의해 $\operatorname{Mix}_n \cap O$에서 $W_f \le 0$이므로 해를 따른 도함수의 (3)에 의해 $v$는 단조감소이고, 상대 엔트로피의 (2)에 의해 $0 \le v(t)$이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $v$는 $\infty$에서 어떤 실수 $\ell$로 수렴한다.

해가 $O$의 경계에서 떨어져 있음을 보이자. $v(0) = W(x)$를 $c$라 하고 $b = -\sum_{j \in S} \hat{x}_j\ln\hat{x}_j$라 하자. $0 \le t$이면 $v(t) \le c$이므로
$$
\sum_{j \in S} \hat{x}_j\ln\frac{1}{\varphi_{x,j}(t)} = v(t) + b \le c + b
$$
이다. $\varphi_{x,j}(t) \le 1$이므로 왼쪽의 항은 모두 $0$ 이상이고, 따라서 항 하나하나가 $c + b$ 이하이다. 그러므로 $i \in S$이면 $\varphi_{x,i}(t) \ge \exp(-(c + b)/\hat{x}_i)$이다. 이 유한 개의 양수 가운데 가장 작은 것을 $\delta$라 하면, 모든 $0 \le t$에서 $\varphi_x(t)$는
$$
\begin{aligned}
K = \{&y \in \operatorname{Mix}_n : \text{모든 } i \in S \\
&\text{에서 } \delta \le y_i\}
\end{aligned}
$$
에 든다. $K$는 유계인 닫힌집합이므로 [[heine-borel-in-rn|하이네–보렐 정리]]에 의해 콤팩트이고, $K \subseteq \operatorname{Mix}_n \cap O$이다.

[[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)에 의해 $\omega_f(x)$는 공집합이 아니고 $K$에 포함된다. [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $\omega_f(x)$의 모든 점에서 $W$의 값은 $\ell$이다. $y \in \omega_f(x)$라 하자. ω-극한집합의 (3)에 의해 $\omega_f(x)$는 불변이므로 모든 실수 $t$에서 $W(\varphi_y(t)) = \ell$이고, 이 함수를 $t = 0$에서 미분하면 해를 따른 도함수의 (1)에 의해 $W_f(y) = 0$이다. $y \ne \hat{x}$이면 가정과 (2)에 의해 $W_f(y) < 0$이므로 $y = \hat{x}$이다. 따라서 $\omega_f(x) = \{\hat{x}\}$이고, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $\hat{x}$로 수렴한다.

(ii) $\hat{x}$가 안쪽 점이고 진화적으로 안정하다고 하자. (3)에 의해 $\hat{x}$는 평형점이므로 복제자 방정식의 (3)의 (iii)에 의해 $A\hat{x} = c\,\mathbf{1}_n$인 실수 $c$가 있다. 그러면 모든 $y \in \operatorname{Mix}_n$에서 $\langle y, A\hat{x} \rangle = c = \langle \hat{x}, A\hat{x} \rangle$이므로, $y \ne \hat{x}$이면 진화적으로 안정한 전략의 정의의 (가)는 성립하지 않고 (나)가 성립한다. 곧 $\langle y, Ay \rangle < \langle \hat{x}, Ay \rangle$이다. 안쪽 점 $x$에서는 $\operatorname{supp} \hat{x} = \operatorname{supp} x$이므로 (i)에서 결론을 얻는다.

**(5)** $A\hat{x} = \bigl(\frac{1}{5}, \frac{1}{5}, \frac{1}{5}\bigr)$이므로 복제자 방정식의 (3)의 (iii)에 의해 $\hat{x}$는 평형점이다.

(진화적으로 안정하지 않다) $y = \bigl(\frac{2}{5}, 0, \frac{3}{5}\bigr)$라 하자. $A\hat{x}$의 좌표가 모두 같으므로 $\langle y, A\hat{x} \rangle = \langle \hat{x}, A\hat{x} \rangle$이고 (가)는 성립하지 않는다. $Ay = \bigl(\frac{3}{5}, \frac{2}{5}, 0\bigr)$이므로
$$
\begin{aligned}
&\langle y, Ay \rangle - \langle \hat{x}, Ay \rangle \\
&\quad = \frac{1}{5}\cdot\frac{3}{5} - \frac{1}{5}\cdot\frac{2}{5} = \frac{1}{25}
\end{aligned}
$$
이고 (나)도 성립하지 않는다.

(평면으로 옮기기) $z \in \mathbb{R}^2$에서 $\psi(z) = (z_1, z_2, 1 - z_1 - z_2)$라 하고, $h(z) = \bigl(f_1(\psi(z)), f_2(\psi(z))\bigr)$라 하자. $x = \psi(z)$이면
$$
\begin{aligned}
(Ax)_1 &= 1 - z_1 - 3z_2, \\
(Ax)_2 &= z_1, \qquad (Ax)_3 = z_2, \\
\langle x, Ax \rangle &= z_1 + z_2 - z_1^2 \\
&\quad - 3z_1z_2 - z_2^2
\end{aligned}
$$
이므로
$$
\begin{aligned}
h_1(z) &= z_1(1 - 2z_1 - 4z_2 \\
&\quad + z_1^2 + 3z_1z_2 + z_2^2), \\
h_2(z) &= z_2(-z_2 + z_1^2 \\
&\quad + 3z_1z_2 + z_2^2)
\end{aligned}
$$
이다. $h$는 성분이 다항식이므로 연속미분가능하고, 연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. $z' = h(z)$의 최대 해를 $\chi_z$로 쓰자. $q = \bigl(\frac{1}{5}, \frac{1}{5}\bigr)$에서 두 괄호 안의 값은 모두 $0$이므로 $q$는 평형점이고, 그 점에서의 야코비 행렬은 괄호 안의 편미분계수에 $\frac{1}{5}$을 곱한
$$
\frac{1}{5}\begin{pmatrix} -1 & -3 \\ 1 & 0 \end{pmatrix}
$$
이다. 대각합은 $-\frac{1}{5}$, 행렬식은 $\frac{3}{25}$이므로 [[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)의 (i)에 의해 $q$는 $z' = h(z)$의 점근 안정인 평형점이다.

(돌아오기) $x \in \operatorname{Mix}_3$이고 $z = (x_1, x_2)$라 하자. 모든 실수 $t$에서 $\varphi_x(t) \in \operatorname{Mix}_3$이므로 $\varphi_x(t)$의 앞의 두 좌표를 $\zeta(t)$라 하면 $\varphi_x(t) = \psi(\zeta(t))$이고 $\zeta'(t) = h(\zeta(t))$이다. $\zeta$는 $\mathbb{R}$ 위의 해이고 $\zeta(0) = z$이므로 자율 연립 방정식의 흐름의 (8)의 (i)에 의해 모든 실수 $t$에서 $\chi_z(t) = \zeta(t)$이다. 또 $z, w \in \mathbb{R}^2$이면
$$
\begin{aligned}
\lVert z - w \rVert &\le \lVert \psi(z) - \psi(w) \rVert \\
&\le 2\lVert z - w \rVert
\end{aligned}
$$
이다. 셋째 좌표의 차의 제곱이 $2\lVert z - w \rVert^2$ 이하이기 때문이다. $\hat{x} = \psi(q)$이므로, 양수 $\varepsilon$에 대하여 $q$의 안정의 정의에서 $\frac{1}{2}\varepsilon$에 맞는 $\delta$를 잡으면 $\lVert x - \hat{x} \rVert < \delta$인 모든 $x \in \operatorname{Mix}_3$과 $0 \le t$에서 $\lVert \varphi_x(t) - \hat{x} \rVert < \varepsilon$이다. 수렴도 같은 부등식으로 옮겨진다. 따라서 $\hat{x}$는 $\operatorname{Mix}_3$ 안에서 점근 안정이다.
:::

## 예시와 반례

:::example[가위바위보꼴에서 이기는 이득이 더 클 때]
[[evolutionarily-stable-examples|진화적으로 안정한 전략의 예]]의 (4)의 행렬에서 이겨서 얻는 것 $g$가 져서 잃는 것 $h$보다 크면 $\hat{x} = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$이 진화적으로 안정합니다. (4)의 (ii)에 의해 세 종류가 모두 있는 해는 어디서 출발하든 $\hat{x}$로 수렴합니다. $g = h$이면 (2)와 그 항목의 (4)의 (ii)에 의해 $W_f$가 $\operatorname{Mix}_3 \cap O$에서 늘 $0$이어서 $W$는 해를 따라 변하지 않습니다.
:::

:::example[순수 전략이 목표일 때]
$\hat{x} = e_k$이면 $\operatorname{supp} \hat{x} = \{k\}$이고 $W(x) = -\ln x_k$입니다. 복제자 방정식의 평형점과 내시 균형의 (4)에서 쓴 $1 - x_k$와 마찬가지로, $k$의 비율이 늘어나면 줄어드는 함수입니다. 그 (4)는 모두가 $k$일 때 다른 종류의 이득이 모두 더 낮을 것을 요구하지만, (3)은 $e_k$가 진화적으로 안정하기만 하면 됩니다. 만든 수로 $A = \begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix}$이면 $\alpha = 0$, $\beta = -2$이므로 진화적으로 안정한 전략의 예의 (1)의 (i)에 의해 $e_1$은 진화적으로 안정하고, 따라서 $\operatorname{Mix}_2$ 안에서 점근 안정입니다. 첫째 열의 두 성분이 같으므로 복제자 방정식의 평형점과 내시 균형의 (4)로는 이것을 알 수 없습니다.
:::

:::counterexample[안쪽 점이 아니면 (4)의 (ii)의 결론이 성립하지 않을 수 있습니다]
$A = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}$에서 $e_1$과 $e_2$는 모두 진화적으로 안정합니다. 그래서 안쪽 점에서 출발한 해가 모두 $e_1$로 갈 수는 없습니다. 복제자 방정식의 (5)에 의해 첫째 종류의 비율이 처음에 $\frac{2}{3}$보다 작으면 $e_2$로 갑니다.
:::

:::counterexample[목표에 있는 종류가 처음에 없으면 수렴하지 않습니다]
(4)의 (i)에서 $\operatorname{supp} \hat{x} \subseteq \operatorname{supp} x$라는 조건은 뺄 수 없습니다. $\hat{x}$에서 비율이 양수인 종류가 $x$에 없으면, 그 비율은 늘 $0$이므로 해가 $\hat{x}$로 갈 수 없습니다.
:::

## 확인 질문

:::check[$A = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$에서 두 종류가 모두 있는 해가 가는 곳을 (4)로 찾아보세요.]
$\alpha = -1$, $\beta = -2$이므로 진화적으로 안정한 전략의 예의 (1)의 (ii)에 의해 $\hat{x} = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$이 진화적으로 안정하고 안쪽 점입니다. (4)의 (ii)에 의해 두 종류가 모두 있는 해는 모두 $\hat{x}$로 수렴합니다. 복제자 방정식의 (5)의 (ii)와 같은 답입니다.
:::

:::check[(5)의 $\hat{x}$는 점근 안정인데, 그 근처의 해를 따라 $W$가 늘 줄어듭니까?]
그렇지 않습니다. $0 < s < \frac{1}{5}$일 때 $x = \hat{x} + s(1, -1, 0)$은 $\operatorname{Mix}_3$의 점이고, (2)로 계산하면 $W_f(x) = s^2$으로 양수입니다. $s$는 얼마든지 작게 잡을 수 있습니다. 그 점을 지나는 순간 $W$는 커지고 있습니다. 그래도 $\hat{x}$에 충분히 가까이에서 출발한 해는 $\hat{x}$로 수렴합니다.
:::
