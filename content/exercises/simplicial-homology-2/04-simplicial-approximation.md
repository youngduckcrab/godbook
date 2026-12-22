---
written_by: Claude
status: reviewed
sources:
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, 둘째 Lemma 와 그 뒤의 Remark, p. 21 (ivanov.txt:917–929)"
    note: "세분에서 항등함수의 단체 근사가 꼭짓점마다 그 운반 단체의 꼭짓점을 주는 사상이라는 것을 증명하고, 역도 참이라고 적는다. 문제 '항등함수를 한 번 세분한 단체 근사 세기'의 1은 한 번 세분한 경우의 두 방향이다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Theorem 4.7 과 그 증명, p.7 (quanthom.txt:324–340)"
    note: "꼭짓점마다 그것을 속에 품는 단체의 꼭짓점을 아무것이나 주면 항등함수의 단체 근사가 된다는 증명이다. 문제 '항등함수를 한 번 세분한 단체 근사 세기'의 1의 한 방향이다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Proposition 4.2, p.6"
    note: "연속함수가 부분 복합체 위에서 단체 사상의 실현이면 단체 근사가 거기서 그 단체 사상과 같다는 명제이다. 문제 '부분 복합체를 지키는 연속함수'는 부분 복합체의 상이 부분 복합체에 든다는 더 약한 가정에서 단체 근사도 그렇다는 것을 보인다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Example 4.6, p.7 (quanthom.txt:313–321)"
    note: "둘레를 여러 번 감는 함수에는 세분을 거듭해야 단체 근사가 있다는 예이다. 문제 '세분 횟수를 정하면 호모토피류는 유한 개'는 횟수를 정할 때 나올 수 있는 호모토피류의 개수를 위에서 어림한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "9.8절, Theorem 9.8.4, p. 213 (postol.txt:10687–10688)"
    note: "연속함수가 n-뼈대를 n-뼈대로 보내는 함수와 호모토픽하다는 정리이다. 문제 '차원이 작은 복합체에서 나가는 함수'는 단체 복합체의 실현 사이에서 정의역의 차원만큼의 뼈대로 옮기는 경우를 단체 근사로 증명한다."
added: 2026-12-22
---

:::exercise[항등함수를 한 번 세분한 단체 근사 세기]
$K$가 공집합이 아닌 단체 복합체라 하자.
1. 함수 $g : V(\operatorname{Sd} K) \to V(K)$가 $X_K$의 항등함수의 $1$번 세분한 단체 근사인 것은 정확히 모든 $\sigma \in K$에서 $g(c(\sigma)) \in \sigma$일 때임을 보여라.
2. $K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체일 때 그런 $g$의 개수를 구하라.
3. $K$가 $\{0, 1, 2, 3\}$ 위의 꽉 찬 단체일 때 그런 $g$의 개수를 구하라.
:::

:::solution
**1.** [[simplicial-approximation|단체 근사]]의 (2)에 의해 $g$가 단체 근사인 것은 정확히 모든 $y \in X_{\operatorname{Sd} K}$에서
$$
g(\operatorname{car}_{\operatorname{Sd} K}(y)) \subseteq \operatorname{car}_K(\beta_K(y))
$$
일 때이고, [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 (1)의 (ii)에 의해 오른쪽은 $\operatorname{top}(\operatorname{car}_{\operatorname{Sd} K}(y))$이다.

$g$가 단체 근사이고 $\sigma \in K$라 하자. $y = e_{\operatorname{Sd} K, c(\sigma)}$로 두면 $\operatorname{car}_{\operatorname{Sd} K}(y) = \{c(\sigma)\}$이고 그 꼭대기 단체는 $\sigma$이므로 $g(c(\sigma)) \in \sigma$이다.

거꾸로 모든 $\sigma \in K$에서 $g(c(\sigma)) \in \sigma$라 하자. $s = \operatorname{car}_{\operatorname{Sd} K}(y)$의 꼭짓점 $c(\sigma)$에서 [[barycentric-subdivision|무게중심 세분]]의 (3)의 (ii)에 의해 $\sigma \subseteq \operatorname{top}(s)$이므로 $g(c(\sigma)) \in \operatorname{top}(s)$이다. 따라서 $g(s) \subseteq \operatorname{top}(s)$이다.

**2.** 1에 의해 $g$를 정하는 것은 $K$의 단체 $\sigma$마다 $\sigma$의 원소를 하나씩 정하는 것이다. 그 개수는 $|\sigma|$들의 곱이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)). 원소가 $1$개, $2$개, $3$개인 단체가 차례로 $3$개, $3$개, $1$개이므로 $1^3 \cdot 2^3 \cdot 3 = 24$개이다.

**3.** 원소가 $1$개, $2$개, $3$개, $4$개인 단체가 차례로 $4$개, $6$개, $4$개, $1$개이므로 $1^4 \cdot 2^6 \cdot 3^4 \cdot 4 = 64 \cdot 81 \cdot 4 = 20736$개이다.
:::

:::exercise[변을 세 변짜리 경로로 늘이는 함수]
$K$를 $\{0, 1\}$ 위의 꽉 찬 단체, $L$을 $\{\{0, 1\}, \{1, 2\}, \{2, 3\}\}$이 생성하는 단체 복합체라 하자. $0 \le t \le 1$일 때 $x_t = (1 - t)e_{K,0} + t e_{K,1}$로 쓰고, 함수 $\varphi : X_K \to X_L$을 $v \in \{0, 1, 2, 3\}$의 자리의 좌표가
$$
\varphi(x_t)[v] = \max\{0,\ 1 - |3t - v|\}
$$
인 것으로 정한다.
1. $\varphi(x_t)$가 $X_L$의 점이라는 것과 $\varphi$가 연속이라는 것을 보여라.
2. $N \ge 0$일 때 $\operatorname{Sd}^N K$의 꼭짓점을 $w_0, \dots, w_{2^N}$으로 늘어놓아, $u_N(w_k) = x_{k/2^N}$이고 $\operatorname{Sd}^N K$의 $1$-단체가 정확히 $\{w_{k-1}, w_k\}$($1 \le k \le 2^N$)이게 할 수 있음을 보여라.
3. $\varphi$가 $2$번 세분한 단체 근사를 갖지 않음을 보여라.
4. $\varphi$의 $3$번 세분한 단체 근사가 정확히 $8$개임을 보여라.
5. $\varphi$가 $N$번 세분한 단체 근사를 갖는 $N$을 모두 구하라.
:::

:::solution
**1.** $0 \le t \le 1$이면 $j \le 3t \le j + 1$인 $j \in \{0, 1, 2\}$가 있다. 이때 $\varphi(x_t)$의 $j$, $j + 1$의 자리의 좌표는 $1 - (3t - j)$, $3t - j$이고 다른 $v$에서는 $|3t - v| \ge 1$이므로 $0$이다. 좌표가 모두 $0$ 이상이고 합이 $1$이며 운반 집합이 $\{j, j + 1\}$의 부분집합이므로, [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $\varphi(x_t) \in X_L$이다.

$x_t$의 $1$의 자리의 좌표는 $t$이므로 $|t - t'| \le \lVert x_t - x_{t'} \rVert$이다. $v$마다 $\max\{0, 1 - |3t - v|\}$와 $\max\{0, 1 - |3t' - v|\}$의 차의 절댓값은 $3|t - t'|$ 이하이므로 $\varphi$의 성분 함수는 모두 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $\varphi$는 연속이다.

**2.** $N = 0$이면 $w_0 = 0$, $w_1 = 1$이다. $N$에서 성립한다고 하자. $\operatorname{Sd}^{N+1} K$의 꼭짓점은 $\operatorname{Sd}^N K$의 단체의 번호이다. $0 \le k \le 2^N$에서 $w'_{2k} = c(\{w_k\})$, $1 \le k \le 2^N$에서 $w'_{2k-1} = c(\{w_{k-1}, w_k\})$로 두면 $u_{N+1}$의 정의에 의해
$$
\begin{aligned}
u_{N+1}(w'_{2k}) &= u_N(w_k) \\
&= x_{2k/2^{N+1}}, \\
u_{N+1}(w'_{2k-1}) &= \tfrac{1}{2} x_{(k-1)/2^N} + \tfrac{1}{2} x_{k/2^N} \\
&= x_{(2k-1)/2^{N+1}}
\end{aligned}
$$
이다. $\operatorname{Sd}^{N+1} K$의 $1$-단체는 $\operatorname{Sd}^N K$의 $1$-단체와 그 한 꼭짓점의 짝마다 하나씩이므로 $\{w'_{2k-2}, w'_{2k-1}\}$과 $\{w'_{2k-1}, w'_{2k}\}$($1 \le k \le 2^N$)이다.

**두 준비.** 이 늘어놓기에서 $n = 2^N$이라 하자. $\operatorname{conv}_{\operatorname{Sd}^N K}\{w_{k-1}, w_k\}$의 점 가운데 $w_k$의 자리의 좌표가 $r$인 것은 $\beta_K^N$에 의해 $x_{(k-1+r)/n}$으로 간다. 따라서 $w_k$의 자리의 좌표가 양수인 점들의 상은
$$
\begin{aligned}
&\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w_k)) \\
&\quad = \{x_t : 0 \le t \le 1,\ |nt - k| < 1\}
\end{aligned}
$$
이다. 또 $\varphi(x_t) \in \operatorname{st}_L(v)$인 것은 정확히 $|3t - v| < 1$일 때이다. $\varphi$의 $N$번 세분한 단체 근사는 $k$마다, $0 \le t \le 1$이고 $|nt - k| < 1$인 모든 $t$에서 $|3t - v| < 1$인 $v \in \{0, 1, 2, 3\}$을 하나씩 정한 것이다.

**3.** $n = 4$, $k = 2$이면 $t$는 $1/4 < t < 3/4$를 움직이고 $1/3$과 $2/3$이 여기에 든다. $t = 1/3$에서 $|1 - v| < 1$이려면 $v = 1$이고, $t = 2/3$에서 $|2 - v| < 1$이려면 $v = 2$이다. 두 조건을 함께 만족하는 $v$가 없으므로 단체 근사가 없다.

**4.** $n = 8$이면 $3t$는 $3(k-1)/8$과 $3(k+1)/8$ 사이를 움직이고, $k = 0$이면 $0 \le 3t < 3/8$, $k = 8$이면 $21/8 < 3t \le 3$이다. $1 \le k \le 7$이면 조건은 $v - 1 \le 3(k-1)/8$이고 $3(k+1)/8 \le v + 1$이라는 것이다. $k$마다 $3t$의 범위와 조건을 만족하는 $v$는 다음과 같다.

| $k$ | $3t$의 범위 | $v$ |
|---|---|---|
| $0$ | $0$ 이상 $3/8$ 미만 | $0$ |
| $1$ | $0$과 $3/4$ 사이 | $0$, $1$ |
| $2$ | $3/8$과 $9/8$ 사이 | $1$ |
| $3$ | $3/4$과 $3/2$ 사이 | $1$ |
| $4$ | $9/8$과 $15/8$ 사이 | $1$, $2$ |
| $5$ | $3/2$와 $9/4$ 사이 | $2$ |
| $6$ | $15/8$과 $21/8$ 사이 | $2$ |
| $7$ | $9/4$와 $3$ 사이 | $2$, $3$ |
| $8$ | $21/8$ 초과 $3$ 이하 | $3$ |

$k = 0$에서는 $3t = 0$이 들어 있어 $v = 1$이 안 되고, $k = 8$에서는 $3t = 3$이 들어 있어 $v = 2$가 안 된다. 고를 수 있는 것이 둘인 $k$는 $1$, $4$, $7$의 셋이므로 단체 근사는 $2^3 = 8$개이다.

**5.** [[simplicial-approximation|단체 근사]]의 (5)에 의해 $N$번 세분한 단체 근사가 있으면 $N$보다 큰 모든 횟수에서도 있다. 따라서 4에 의해 $N \ge 3$이면 있고, $N \le 2$에서 있다면 $2$번에서도 있어야 하므로 3에 의해 없다. 답은 $N \ge 3$인 모든 정수이다.
:::

:::exercise[부분 복합체를 지키는 연속함수]
$K$, $L$이 단체 복합체이고 $\varphi : X_K \to X_L$이 연속함수라 하자. $K \ne \emptyset$이고, $M$이 $K$의 부분 복합체, $L'$이 $L$의 부분 복합체이며 $\varphi(X_K(M)) \subseteq X_L(L')$이라 하자. $g$가 $\varphi$의 $N$번 세분한 단체 근사라 하자.
1. 모든 $s \in \operatorname{Sd}^N M$에서 $g(s) \in L'$임을 보여라.
2. $y \in X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N M)$이고 $0 \le t \le 1$이면
   $$
   (1 - t)\varphi(\beta_K^N(y)) + t X_g(y)
   $$
   가 $X_L(L')$의 점임을 보여라.
:::

:::solution
**준비.** $y \in X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N M)$이라 하자. [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (3)의 (i)에 의해 $\beta_K^N(y) \in X_K(M)$이므로 가정에 의해 $\varphi(\beta_K^N(y)) \in X_L(L')$이다. $\tau = \operatorname{car}_L(\varphi(\beta_K^N(y)))$라 하면 [[geometric-realization|기하적 실현]]의 (4)의 (i)에 의해 $\tau \in L'$이다.

**1.** $s \in \operatorname{Sd}^N M$이라 하고, 운반 단체가 $s$인 점 $y$를 잡는다([[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (3)의 (iii)). $\operatorname{car}_{\operatorname{Sd}^N K}(y) = s \in \operatorname{Sd}^N M$이므로 $y \in X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N M)$이고 준비의 $\tau$는 $L'$의 단체이다. [[simplicial-approximation|단체 근사]]의 (2)의 (나)에 의해 $g(s) \subseteq \tau$이다. $g(s)$는 $\tau$의 공집합이 아닌 부분집합이므로 $g(s) \in L'$이다.

**2.** 준비의 $\tau$에 대하여 $\varphi(\beta_K^N(y)) \in \operatorname{conv}_L \tau$이고, 단체 근사의 (2)의 (다)에 의해 $X_g(y) \in \operatorname{conv}_L \tau$이다. $\operatorname{conv}_L \tau$는 볼록하므로 두 점을 잇는 선분의 점은 모두 $\operatorname{conv}_L \tau$에 들고, $\tau \in L'$이므로 $\operatorname{conv}_L \tau \subseteq X_L(L')$이다.
:::

:::exercise[단체 근사가 공통인 두 함수]
$K$, $L$이 단체 복합체라 하자.
1. 연속함수 $\varphi, \varphi' : X_K \to X_L$과 정수 $N \ge 0$이 있어, 한 함수 $g$가 $\varphi$와 $\varphi'$ 모두의 $N$번 세분한 단체 근사라 하자. $\varphi$가 $\varphi'$과 호모토픽임을 보여라.
2. $K$를 $\{0, 1\}$ 위의 꽉 찬 단체, $P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하자. $f : K \to P$를 $f(0) = 0$, $f(1) = 1$인 단체 사상, $g : \operatorname{Sd} K \to P$를 $g(1) = 0$, $g(5) = 2$, $g(4) = 1$인 단체 사상이라 하고 $\varphi = X_g \circ \beta_K^{-1}$로 두자. $\varphi$와 $X_f$의 값이 $e_{K,0}$과 $e_{K,1}$에서 같음을 보여라.
3. 2의 $\varphi$와 $X_f$에 공통인 $N$번 세분한 단체 근사는 어떤 $N \ge 0$에서도 없음을 보여라.
4. 2의 $\varphi$가 $X_f$와 호모토픽임을 보여라. 따라서 1의 역은 거짓이다.
:::

:::solution
**1.** [[simplicial-approximation-is-homotopic|단체 근사의 실현은 호모토픽하다]]의 (2)의 (ii)에 의해 $\varphi$와 $\varphi'$은 둘 다 $X_g \circ (\beta_K^N)^{-1}$과 호모토픽이다. 호모토픽은 동치관계이므로([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)) $\varphi$는 $\varphi'$과 호모토픽이다.

**2.** $\operatorname{Sd} K$의 극대 단체 $\{1, 5\}$, $\{4, 5\}$의 $g$에 의한 상 $\{0, 2\}$, $\{1, 2\}$는 $P$의 단체이므로 $g$는 단체 사상이다. $\beta_K$는 $\operatorname{Sd} K$의 꼭짓점 $1$, $4$의 점을 $e_{K,0}$, $e_{K,1}$로 보내므로 $\varphi(e_{K,0}) = e_{P,g(1)} = e_{P,0}$이고 $\varphi(e_{K,1}) = e_{P,g(4)} = e_{P,1}$이다. $X_f$의 값도 $e_{P,0}$, $e_{P,1}$이다.

**3.** $h$가 공통인 $N$번 세분한 단체 근사라 하자. $b = \frac{1}{2}e_{K,0} + \frac{1}{2}e_{K,1}$로 두고 $\beta_K^N(y) = b$인 $y$를 잡는다. $b$는 $\operatorname{Sd} K$의 꼭짓점 $5$의 점의 $\beta_K$에 의한 상이므로 $\varphi(b) = e_{P,2}$이고 그 운반 단체는 $\{2\}$이다. $X_f(b) = \frac{1}{2}e_{P,0} + \frac{1}{2}e_{P,1}$의 운반 단체는 $\{0, 1\}$이다. [[simplicial-approximation|단체 근사]]의 (2)의 (나)에 의해 $h(\operatorname{car}_{\operatorname{Sd}^N K}(y))$는 $\{2\}$와 $\{0, 1\}$ 모두에 포함되므로 공집합이다. 그러나 운반 단체는 공집합이 아니므로 그 상도 공집합이 아니다. 모순이다.

**4.** $\kappa : X_K \to X_K$를 값이 모두 $e_{K,0}$인 상수함수라 하자. $X_K = \operatorname{conv}_K \{0, 1\}$은 볼록하므로 단체 근사의 실현은 호모토픽하다의 (1)에 의해 $X_K$의 항등함수는 $\kappa$와 호모토픽이다. $\varphi$와 $X_f$는 연속이므로 [[homotopy-of-maps|호모토피]]의 (3)에 의해 $\varphi$는 $\varphi \circ \kappa$와, $X_f$는 $X_f \circ \kappa$와 호모토픽이다. 2에 의해 $\varphi \circ \kappa$와 $X_f \circ \kappa$는 둘 다 값이 모두 $e_{P,0}$인 상수함수이므로, $\varphi$는 $X_f$와 호모토픽이다.
:::

:::exercise[차원이 작은 복합체에서 나가는 함수]
$K$, $L$이 단체 복합체이고 $K \ne \emptyset$이며 $K$의 차원이 $q$라 하자. $\varphi : X_K \to X_L$이 연속함수이면, $\varphi$와 호모토픽이고 $\psi(X_K) \subseteq X_L(L^{\le q})$인 연속함수 $\psi : X_K \to X_L$이 있음을 보여라.
:::

:::solution
[[simplicial-approximation-theorem|단체 근사 정리]]의 (2)에 의해 $\varphi$의 $N$번 세분한 단체 근사 $g : \operatorname{Sd}^N K \to L$이 있는 $N \ge 0$이 있다. $\psi = X_g \circ (\beta_K^N)^{-1}$로 두면 $\psi$는 연속이고([[simplicial-approximation|단체 근사]]의 (3)), [[simplicial-approximation-is-homotopic|단체 근사의 실현은 호모토픽하다]]의 (2)의 (ii)에 의해 $\varphi$는 $\psi$와 호모토픽이다.

$x \in X_K$이고 $y = (\beta_K^N)^{-1}(x)$, $s = \operatorname{car}_{\operatorname{Sd}^N K}(y)$라 하자. [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (1)의 (ii)에 의해 $\operatorname{Sd}^N K$의 차원은 $q$이므로 $|s| \le q + 1$이다. [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (2)의 (i)에 의해 $\psi(x) = X_g(y)$의 운반 단체는 $g(s)$이고, $|g(s)| \le |s| \le q + 1$이므로 $g(s) \in L^{\le q}$이다. [[geometric-realization|기하적 실현]]의 (4)의 (i)에 의해 $\psi(x) \in X_L(L^{\le q})$이다.
:::

:::exercise[세분 횟수를 정하면 호모토피류는 유한 개]
$K$, $L$이 단체 복합체이고 $N \ge 0$이 정수라 하자. $a = |V(\operatorname{Sd}^N K)|$, $b = |V(L)|$로 둔다.
1. $\varphi_1, \dots, \varphi_n$이 $X_K$에서 $X_L$로의 연속함수이고, 저마다 $N$번 세분한 단체 근사를 가지며, $i \ne j$이면 $\varphi_i$는 $\varphi_j$와 호모토픽이 아니라 하자. $n \le b^a$임을 보여라.
2. $P$가 $\{0, 1, 2\}$ 위의 단체의 둘레이고 $K = L = P$일 때, 모든 $N \ge 0$에서 $a = 3 \cdot 2^N$임을 보이고, $N = 0$과 $N = 1$에서 1의 상한을 구하라.
:::

:::solution
**1.** $1 \le i \le n$에서 $\varphi_i$의 $N$번 세분한 단체 근사 가운데 [[simplicial-approximation-theorem|단체 근사 정리]]의 (1)의 식이 주는 것을 $g_i$라 하자. $i \ne j$이고 $g_i = g_j$이면 이 함수는 $\varphi_i$와 $\varphi_j$에 공통인 단체 근사이므로, 문제 '단체 근사가 공통인 두 함수'의 1에 의해 $\varphi_i$가 $\varphi_j$와 호모토픽이 되어 가정과 어긋난다. 따라서 $g_1, \dots, g_n$은 $V(\operatorname{Sd}^N K)$에서 $V(L)$로의 서로 다른 함수이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 그런 함수는 모두 $b^a$개이므로 $n \le b^a$이다.

**2.** $\operatorname{Sd}^N P$의 꼭짓점의 개수와 $1$-단체의 개수가 둘 다 $3 \cdot 2^N$이고 차원이 $1$임을 귀납으로 보인다. $N = 0$이면 $3$개씩이다. $N$에서 성립하면, $\operatorname{Sd}^{N+1} P$의 꼭짓점은 $\operatorname{Sd}^N P$의 단체마다 하나씩이므로 $3 \cdot 2^N + 3 \cdot 2^N = 3 \cdot 2^{N+1}$개이고, $1$-단체는 $\operatorname{Sd}^N P$의 $1$-단체와 그 한 꼭짓점의 짝마다 하나씩이므로 $2 \cdot 3 \cdot 2^N = 3 \cdot 2^{N+1}$개이다. 차원은 세분해도 그대로이다.

$b = 3$이므로 상한은 $N = 0$에서 $3^3 = 27$, $N = 1$에서 $3^6 = 729$이다.
:::
