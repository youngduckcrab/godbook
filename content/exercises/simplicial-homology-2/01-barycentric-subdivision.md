---
written_by: Claude
status: reviewed
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Example 3.5, p.5 (quanthom.txt:238–242)"
    note: "무게중심 전체를 꼭짓점으로, 포함으로 이어지는 단체의 열을 단체로 하는 무게중심 세분의 정의이다. 문제 '꼭짓점이 음수인 경로의 세분'과 문제 '차원이 2 이하인 복합체의 세분 세기'는 이 정의대로 단체를 적고 세는 일이다."
added: 2026-12-22
---

:::exercise[번호를 읽고 쓰기]
1. $\sigma = \{-3, 0, 2\}$의 번호 $c(\sigma)$를 구하라.
2. 번호가 $100$인 정수의 유한집합을 모두 구하라.
3. $\mathbb{Z}$의 유한 부분집합 $\sigma$에 대하여, $c(\sigma) < 8$인 것은 정확히 $\sigma \subseteq \{-1, 0, 1\}$일 때임을 보여라.
:::

:::solution
**1.** $\mu(-3) = 6 - 1 = 5$, $\mu(0) = 0$, $\mu(2) = 4$이므로 $c(\sigma) = 2^5 + 2^0 + 2^4 = 32 + 1 + 16 = 49$이다.

**2.** $100 = 64 + 32 + 4 = 2^6 + 2^5 + 2^2$이다. $\mu(3) = 6$, $\mu(-3) = 5$, $\mu(1) = 2$이므로 $c(\{-3, 1, 3\}) = 100$이다. [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 (4)에 의해 번호가 같은 유한집합은 하나뿐이므로 답은 $\{-3, 1, 3\}$ 하나이다.

**3.** $\sigma = \emptyset$이면 $c(\sigma) = 0 < 8$이고 $\sigma \subseteq \{-1, 0, 1\}$이다. $\sigma \ne \emptyset$이라 하고 $m = \max\{\mu(v) : v \in \sigma\}$로 두자. 정수의 유한집합의 번호의 (3)에 의해 $2^m \le c(\sigma) < 2^{m+1}$이다. $m \le 2$이면 $c(\sigma) < 2^3 = 8$이고, $m \ge 3$이면 $c(\sigma) \ge 2^3 = 8$이다. 따라서 $c(\sigma) < 8$인 것은 정확히 $m \le 2$, 곧 모든 $v \in \sigma$에서 $\mu(v) \in \{0, 1, 2\}$일 때이다. $\mu(0) = 0$, $\mu(-1) = 1$, $\mu(1) = 2$이고 $\mu$는 같은 항목의 (1)에 의해 단사이므로, 이것은 $\sigma \subseteq \{-1, 0, 1\}$과 같은 말이다.
:::

:::exercise[꼭짓점이 음수인 경로의 세분]
$K$를 $\{\{-1, 1\}, \{1, 2\}\}$가 생성하는 단체 복합체, $L$을 $\{\{1, 2\}\}$가 생성하는 단체 복합체라 하자.
1. $\operatorname{Sd} K$의 꼭짓점과 $1$-단체를 모두 적어라.
2. $\operatorname{Sd} K$의 단체 $\{4\}$, $\{4, 6\}$, $\{4, 20\}$의 꼭대기 단체를 구하라.
3. $\operatorname{Sd} L$의 단체를 모두 적고, 2의 세 단체 가운데 $\operatorname{Sd} L$에 드는 것을 꼭대기 단체로 가려라.
:::

:::solution
**1.** $K$의 단체는 $\{-1\}$, $\{1\}$, $\{2\}$, $\{-1, 1\}$, $\{1, 2\}$의 다섯이다. $\mu(-1) = 1$, $\mu(1) = 2$, $\mu(2) = 4$이므로 번호는 차례로
$$
2, \quad 4, \quad 16, \quad 6, \quad 20
$$
이고, 이 다섯이 $\operatorname{Sd} K$의 꼭짓점이다. $\operatorname{Sd} K$의 $1$-단체는 길이 $2$인 깃발, 곧 변과 그 변의 한 꼭짓점의 짝마다 하나씩이다([[barycentric-subdivision|무게중심 세분]]의 (2)의 (ii)). 깃발 $(\{-1\}, \{-1, 1\})$, $(\{1\}, \{-1, 1\})$, $(\{1\}, \{1, 2\})$, $(\{2\}, \{1, 2\})$에서
$$
\{2, 6\}, \quad \{4, 6\}, \quad \{4, 20\}, \quad \{16, 20\}
$$
을 얻는다.

**2.** 꼭대기 단체는 가장 큰 원소가 번호인 단체이다. $4 = c(\{1\})$, $6 = c(\{-1, 1\})$, $20 = c(\{1, 2\})$이므로 차례로 $\{1\}$, $\{-1, 1\}$, $\{1, 2\}$이다.

**3.** $L$의 단체는 $\{1\}$, $\{2\}$, $\{1, 2\}$이므로 $\operatorname{Sd} L$의 단체는 $\{4\}$, $\{16\}$, $\{20\}$, $\{4, 20\}$, $\{16, 20\}$이다. [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (1)에 의해 $\operatorname{Sd} K$의 단체가 $\operatorname{Sd} L$에 드는 것은 정확히 그 꼭대기 단체가 $L$에 들 때이다. 2의 꼭대기 단체 가운데 $\{1\}$과 $\{1, 2\}$는 $L$의 단체이고 $\{-1, 1\}$은 아니므로, $\{4\}$와 $\{4, 20\}$은 $\operatorname{Sd} L$에 들고 $\{4, 6\}$은 들지 않는다. 위의 목록과 맞는다.
:::

:::exercise[사면체의 점이 든 작은 조각]
$K$를 $\{0, 1, 2, 3\}$ 위의 꽉 찬 단체라 하자.
1. $x = (1/10, 2/5, 1/5, 3/10)$에 대하여 $\beta_K^{-1}(x)$의 $0$이 아닌 좌표를 모두 구하고, 그 운반 단체를 번호로 적어라.
2. $x = (1/2, 1/4, 1/4, 0)$에 대하여 같은 일을 하라.
3. 이제 $K$를 공집합이 아닌 아무 단체 복합체라 하고 $x \in X_K$라 하자. $\beta_K^{-1}(x)$의 운반 단체의 원소의 개수는 $x$의 서로 다른 양수 좌표 값의 개수와 같음을 보여라.
:::

:::solution
[[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 (3)에 의해 $\beta_K^{-1}(x)$의 $c(\sigma)$의 자리의 좌표는 $\gamma_\sigma(x)$이다. $\gamma_\sigma(x) > 0$인 것은 정확히 $\sigma$에서의 좌표의 최솟값이 $M_\sigma(x)$보다 클 때이다.

**1.** 좌표를 큰 것부터 적으면 꼭짓점 $1, 3, 2, 0$에서 $2/5$, $3/10$, $1/5$, $1/10$이다. $\sigma$의 모든 좌표가 $\sigma$ 밖의 모든 좌표보다 커야 하므로 $\gamma_\sigma(x) > 0$일 수 있는 $\sigma$는 $\{1\}$, $\{1, 3\}$, $\{1, 2, 3\}$, $\{0, 1, 2, 3\}$뿐이고, 값은 차례로
$$
\begin{aligned}
1 \cdot (2/5 - 3/10) &= 1/10, \\
2 \cdot (3/10 - 1/5) &= 1/5, \\
3 \cdot (1/5 - 1/10) &= 3/10, \\
4 \cdot (1/10 - 0) &= 2/5
\end{aligned}
$$
이다. 합은 $1$이다. 번호는 $c(\{1\}) = 4$, $c(\{1, 3\}) = 4 + 64 = 68$, $c(\{1, 2, 3\}) = 84$, $c(\{0, 1, 2, 3\}) = 85$이므로 운반 단체는 $\{4, 68, 84, 85\}$이다.

**2.** 같은 까닭으로 $\sigma$는 $\{0\}$과 $\{0, 1, 2\}$만 남는다. $\{0, 1\}$과 $\{0, 2\}$는 밖에 같은 값 $1/4$이 있어 $\gamma_\sigma(x) = 0$이고, $\{0, 1, 2, 3\}$은 최솟값이 $0$이어서 $\gamma_\sigma(x) = 0$이다. 남은 값은
$$
\begin{aligned}
1 \cdot (1/2 - 1/4) &= 1/4, \\
3 \cdot (1/4 - 0) &= 3/4
\end{aligned}
$$
이고, 번호는 $c(\{0\}) = 1$, $c(\{0, 1, 2\}) = 21$이므로 운반 단체는 $\{1, 21\}$이다.

**3.** 양수 $r$가 $x$의 어떤 좌표의 값일 때 $\sigma_r = \{v \in V(K) : x[v] \ge r\}$로 두자. $\sigma_r$는 $\operatorname{car}_K(x)$의 공집합이 아닌 부분집합이므로 $K$의 단체이다. $\sigma_r$에서의 최솟값은 $r$이고 $\sigma_r$ 밖의 좌표는 모두 $r$보다 작으며 $r > 0$이므로 $\gamma_{\sigma_r}(x) > 0$이다. 거꾸로 $\gamma_\sigma(x) > 0$이고 $r$가 $\sigma$에서의 좌표의 최솟값이면, $M_\sigma(x) \ge 0$이므로 $r > 0$이고, $\sigma$ 밖의 좌표는 모두 $r$보다 작으므로 $\sigma = \sigma_r$이다. 또 $r < r'$이 둘 다 $x$의 양수 좌표 값이면 $x[v] = r$인 $v$가 $\sigma_r$에는 들고 $\sigma_{r'}$에는 들지 않으므로 $\sigma_r \ne \sigma_{r'}$이다. 따라서 $r$에 $c(\sigma_r)$를 대응시키는 함수는 $x$의 양수 좌표 값 전체의 집합에서 $\beta_K^{-1}(x)$의 운반 단체로의 전단사이다.
:::

:::exercise[차원이 2 이하인 복합체의 세분 세기]
$K$가 차원이 $2$ 이하인 공집합이 아닌 단체 복합체이고, $p \in \{0, 1, 2\}$에서 $K$의 $p$-단체의 개수를 $f_p$라 하자.
1. $\operatorname{Sd} K$의 $0$-단체, $1$-단체, $2$-단체의 개수를 $f_0$, $f_1$, $f_2$로 나타내라.
2. 두 복합체 $K$와 $\operatorname{Sd} K$에서 "$0$-단체의 개수 − $1$-단체의 개수 + $2$-단체의 개수"가 같음을 확인하라.
3. $K$가 $\{\{0, 1, 2\}, \{0, 2, 3\}, \{4, 5\}, \{7\}\}$이 생성하는 단체 복합체일 때 1의 세 수를 구하라.
:::

:::solution
**1.** [[barycentric-subdivision|무게중심 세분]]의 (2)의 (ii)에 의해 $\operatorname{Sd} K$의 $p$-단체의 개수는 $K$의 길이 $p + 1$인 깃발의 개수이다.

길이 $1$인 깃발은 $K$의 단체 하나씩이므로 $f_0 + f_1 + f_2$개이다. 길이 $2$인 깃발 $(\tau, \sigma)$는 $\sigma$와 그 공집합이 아닌 진부분집합 $\tau$의 짝이다. $|\sigma| = 1$이면 그런 $\tau$가 없고, $|\sigma| = 2$이면 $2$개, $|\sigma| = 3$이면 $2^3 - 2 = 6$개이므로 모두 $2f_1 + 6f_2$개이다. 길이 $3$인 깃발의 가장 큰 항은 원소가 $3$개 이상이므로 $2$-단체이고, 무게중심 세분의 (3)의 (v)에 의해 $2$-단체마다 $3! = 6$개이므로 모두 $6f_2$개이다.

**2.** 1의 세 수에서
$$
\begin{aligned}
&(f_0 + f_1 + f_2) \\
&\quad - (2f_1 + 6f_2) + 6f_2 \\
&= f_0 - f_1 + f_2
\end{aligned}
$$
이다.

**3.** 꼭짓점은 $0, 1, 2, 3, 4, 5, 7$의 $7$개, $1$-단체는 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$, $\{0, 3\}$, $\{2, 3\}$, $\{4, 5\}$의 $6$개, $2$-단체는 $2$개이다. 따라서 $\operatorname{Sd} K$의 $0$-단체는 $15$개, $1$-단체는 $12 + 12 = 24$개, $2$-단체는 $12$개이다. $7 - 6 + 2 = 3$이고 $15 - 24 + 12 = 3$이다.
:::

:::exercise[단체 사상의 세분과 합성]
$J$, $K$, $L$이 단체 복합체이고 $f : J \to K$와 $g : K \to L$이 단체 사상이라 하자. $\operatorname{Sd} f$는 [[barycentric-subdivision-examples|무게중심 세분의 예]]의 (4)의 것이다.
1. $\operatorname{Sd}(g \circ f) = \operatorname{Sd} g \circ \operatorname{Sd} f$임을 보이고, $K$의 항등함수의 세분이 $\operatorname{Sd} K$의 항등함수임을 보여라.
2. $f$가 단체 동형사상인 것은 정확히 $\operatorname{Sd} f$가 단체 동형사상일 때임을 보여라.
:::

:::solution
**1.** $\operatorname{Sd} J$의 꼭짓점은 $\sigma \in J$로 $c(\sigma)$의 꼴로 쓰인다. 정의에 의해
$$
\begin{aligned}
&(\operatorname{Sd} g)\bigl((\operatorname{Sd} f)(c(\sigma))\bigr) \\
&\quad = (\operatorname{Sd} g)(c(f(\sigma))) \\
&\quad = c(g(f(\sigma)))
\end{aligned}
$$
이고, 이것은 $(\operatorname{Sd}(g \circ f))(c(\sigma))$이다. $i$가 $V(K)$의 항등함수이면 $\sigma \in K$에서 $(\operatorname{Sd} i)(c(\sigma)) = c(i(\sigma)) = c(\sigma)$이다.

**2.** $f$가 단체 동형사상이면 $f^{-1} : K \to J$도 단체 사상이고, 1에 의해 $\operatorname{Sd} f$와 $\operatorname{Sd}(f^{-1})$은 어느 차례로 합성해도 항등함수이다. 따라서 $\operatorname{Sd} f$는 전단사이고 그 역함수 $\operatorname{Sd}(f^{-1})$은 단체 사상이므로 단체 동형사상이다.

거꾸로 $\operatorname{Sd} f$가 단체 동형사상이라 하자. $\operatorname{Sd} f$는 전단사이고, [[barycentric-subdivision|무게중심 세분]]의 (1)에 의해 단체에 번호를 대응시키는 함수도 전단사이므로, $\sigma$에 $f(\sigma)$를 대응시키는 함수 $J \to K$는 전단사이다. 이로부터 다음을 얻는다.

- $f$는 단사이다. $u, v \in V(J)$이고 $f(u) = f(v)$이면 $f(\{u\}) = f(\{v\})$이므로 $\{u\} = \{v\}$이고 $u = v$이다.
- $f$는 전사이다. $w \in V(K)$이면 $f(\sigma) = \{w\}$인 $\sigma \in J$가 있고, $v \in \sigma$를 하나 잡으면 $f(v) = w$이다.
- $f^{-1}$은 단체 사상이다. $\tau \in K$이면 $f(\sigma) = \tau$인 $\sigma \in J$가 있고 $f$가 단사이므로 $f^{-1}(\tau) = \sigma \in J$이다.

따라서 $f$는 단체 동형사상이다. $J$나 $K$가 빈 복합체이어도 이 논의는 그대로 성립한다.
:::

:::exercise[둘씩 변을 이루는 꼭짓점들]
$K$가 단체 복합체라 하자.
1. $S$가 $V(\operatorname{Sd} K)$의 공집합이 아닌 부분집합이고, $S$의 서로 다른 모든 두 원소 $a$, $b$에서 $\{a, b\} \in \operatorname{Sd} K$라 하자. $S \in \operatorname{Sd} K$임을 보여라.
2. $P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하자. $P$는 어떤 단체 복합체의 무게중심 세분과도 단체 동형이 아님을 보여라.
:::

:::solution
**1.** $T = \{\sigma \in K : c(\sigma) \in S\}$로 두면 $T$는 공집합이 아니고, [[barycentric-subdivision|무게중심 세분]]의 (1)에 의해 $S = \{c(\sigma) : \sigma \in T\}$이다. $\sigma, \tau \in T$라 하자. $\sigma = \tau$이면 $\sigma \subseteq \tau$이다. $\sigma \ne \tau$이면 $c(\sigma) \ne c(\tau)$이므로 가정에 의해 $\{c(\sigma), c(\tau)\} \in \operatorname{Sd} K$이고, 무게중심 세분의 (2)의 (i)을 $\{\sigma, \tau\}$에 쓰면 $\sigma \subseteq \tau$이거나 $\tau \subseteq \sigma$이다. 그러면 $T$의 모든 두 원소가 이 조건을 만족하므로, 같은 (2)의 (i)을 $T$에 쓰면 $S \in \operatorname{Sd} K$이다.

**2.** $h : P \to \operatorname{Sd} K$가 단체 동형사상이라 하자. $S = h(\{0, 1, 2\})$로 두자. $S$의 서로 다른 두 원소는 $\{0, 1, 2\}$의 서로 다른 두 원소 $u$, $v$로 $h(u)$, $h(v)$라 쓸 수 있고, $\{u, v\} \in P$이므로 $\{h(u), h(v)\} \in \operatorname{Sd} K$이다. 1에 의해 $S \in \operatorname{Sd} K$이다. [[simplicial-map|단체 사상]]의 (5)에 의해 $h(\{0, 1, 2\}) \in \operatorname{Sd} K$이면 $\{0, 1, 2\} \in P$이어야 하는데, $\{0, 1, 2\}$는 $P$의 단체가 아니다. 이 모순에 의해 그런 $h$는 없다.
:::

:::exercise[세분의 부분 복합체 가운데 부분 복합체의 세분인 것]
$K$가 단체 복합체라 하자.
1. $L$, $L'$이 $K$의 부분 복합체이고 $\operatorname{Sd} L = \operatorname{Sd} L'$이면 $L = L'$임을 보여라.
2. $K$가 $\{0, 1\}$ 위의 꽉 찬 단체일 때, $\{\{1, 5\}\}$가 생성하는 $\operatorname{Sd} K$의 부분 복합체 $M$은 $K$의 어떤 부분 복합체의 세분도 아님을 보여라.
3. $M$이 $\operatorname{Sd} K$의 부분 복합체라 하자. $M = \operatorname{Sd} L$인 $K$의 부분 복합체 $L$이 있는 것은 정확히, $t \in M$이고 $s \in \operatorname{Sd} K$이며 $\operatorname{top}(s) \subseteq \operatorname{top}(t)$인 모든 $s$, $t$에서 $s \in M$일 때임을 보여라.
:::

:::solution
**1.** [[barycentric-subdivision|무게중심 세분]]의 (1)에 의해 $V(\operatorname{Sd} L) = \{c(\sigma) : \sigma \in L\}$이고 $L'$에서도 그렇다. $\sigma \in L$이면 $c(\sigma) \in V(\operatorname{Sd} L')$이므로 $c(\sigma) = c(\sigma')$인 $\sigma' \in L'$이 있고, [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 (4)에 의해 $\sigma = \sigma' \in L'$이다. 거꾸로도 같다.

**2.** $V(M) = \{1, 5\}$이고 $1 = c(\{0\})$, $5 = c(\{0, 1\})$이다. $M = \operatorname{Sd} L$이라 하면 $V(M) = \{c(\sigma) : \sigma \in L\}$이므로 번호의 단사성에 의해 $L = \{\{0\}, \{0, 1\}\}$이다. 그런데 $\{1\}$은 $\{0, 1\}$의 부분집합이면서 $L$에 들지 않으므로 $L$은 단체 복합체가 아니다.

**3.** $M = \operatorname{Sd} L$이라 하자. $t \in M$이면 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (1)에 의해 $\operatorname{top}(t) \in L$이다. $\operatorname{top}(s) \subseteq \operatorname{top}(t)$이면 $\operatorname{top}(s)$는 공집합이 아니므로 $\operatorname{top}(s) \in L$이고, 같은 (1)에 의해 $s \in \operatorname{Sd} L = M$이다.

거꾸로 조건이 성립한다고 하고 $L = \{\operatorname{top}(t) : t \in M\} \subseteq K$로 두자. $L$은 $K$의 부분 복합체이다. $t \in M$이고 $\tau$가 $\operatorname{top}(t)$의 공집합이 아닌 부분집합이면, 무게중심 세분의 (3)의 (iv)에 의해 $s = \{c(\tau)\}$에서 $\operatorname{top}(s) = \tau \subseteq \operatorname{top}(t)$이므로 $s \in M$이고 $\tau = \operatorname{top}(s) \in L$이기 때문이다([[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (i)).

이제 $s \in \operatorname{Sd} K$에 대하여 $s \in \operatorname{Sd} L$인 것은 정확히 $\operatorname{top}(s) \in L$일 때이다. $s \in M$이면 $\operatorname{top}(s) \in L$이므로 $s \in \operatorname{Sd} L$이다. $s \in \operatorname{Sd} L$이면 $\operatorname{top}(s) = \operatorname{top}(t)$인 $t \in M$이 있고, 조건에 의해 $s \in M$이다. 따라서 $M = \operatorname{Sd} L$이다. $M = \emptyset$이면 $L = \emptyset$이다.
:::
