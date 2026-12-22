---
written_by: Claude
status: reviewed
sources:
  - ref: ivanov-alexander-sperner
    loc: "2. A lemma of Alexander 절, Pseudo-identical maps 소제목과 Alexander's lemma, pp. 10–11 (ivanov.txt:447–499)"
    note: "꼭짓점마다 그 운반 단체의 꼭짓점을 주는 단체 사상이 세분한 사슬을 처음 사슬로 되돌린다는 것을 원소가 둘인 체 위에서 차원에 대한 귀납으로 증명한다. 문제 '단체마다 꼭짓점을 고르는 함수'의 2는 한 번 세분한 경우의 같은 결론을 아무 계수환에서 뿔 운반자로 얻는다."
  - ref: ivanov-alexander-sperner
    loc: "7. Sperner's lemma and its combinatorial proof 절, Sperner colorings 소제목과 Theorem (Sperner's lemma), p. 30 (ivanov.txt:1348–1359)"
    note: "꼭짓점의 이름이 면의 조건을 만족하면 모든 이름이 나타나는 가장 큰 차원의 단체가 홀수 개라는 정리이고, 출처는 짝을 두 번 세어 증명한다. 문제 '거듭 세분한 단체의 꼭짓점에 이름 붙이기'는 거듭한 무게중심 세분에서의 이 정리를 세분 사슬 사상으로 증명한다."
  - ref: bjorner-brouwer
    loc: "1장의 Exercises 4 (a), p.12 (b.txt:539–541)"
    note: "구면의 삼각분할의 꼭짓점을 d + 1가지로 칠하면 모든 색이 나타나는 가장 큰 단체가 짝수 개라는 연습문제이다. 문제 '거듭 세분한 단체의 꼭짓점에 이름 붙이기'와 같은 정리의 다른 꼴이다."
added: 2026-12-22
---

:::exercise[음수 꼭짓점이 있는 경로의 세분 사슬]
$K$를 $\{\{-2, 1\}, \{1, 2\}\}$가 생성하는 단체 복합체라 하고 $R = \mathbb{Z}$로 둔다.
1. $K$의 다섯 단체의 번호를 구하라.
2. $x = e_{\{-2,1\}} + e_{\{1,2\}}$에 대하여 $\lambda^K_1(x)$를 구하고, $\partial_1(\lambda^K_1(x)) = \lambda^K_0(\partial_1(x))$를 확인하라.
3. $((\ell_K)_\#)_1(\lambda^K_1(x)) = x$를 확인하라.
4. [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (2)의 사슬 호모토피 $h$에 대하여, $\operatorname{Sd} K$의 다섯 꼭짓점 $w$에서 $h_0(e_{\{w\}})$를 구하라.
:::

:::solution
**1.** $\mu(-2) = 3$, $\mu(1) = 2$, $\mu(2) = 4$이므로 $c(\{-2\}) = 8$, $c(\{1\}) = 4$, $c(\{2\}) = 16$, $c(\{-2, 1\}) = 12$, $c(\{1, 2\}) = 20$이다.

**2.** [[subdivision-chain-map|세분 사슬 사상]]의 (3)을 쓴다. $\{-2, 1\}$의 꼭짓점 열은 크기순인 $(-2, 1)$과 부호가 $-1$인 $(1, -2)$이고 $F_{(-2,1)} = \{8, 12\}$, $F_{(1,-2)} = \{4, 12\}$이다. $\{1, 2\}$에서는 $F_{(1,2)} = \{4, 20\}$, $F_{(2,1)} = \{16, 20\}$이다. 따라서
$$
\begin{aligned}
\lambda^K_1(x) ={}& e_{\{8,12\}} - e_{\{4,12\}} \\
&+ e_{\{4,20\}} - e_{\{16,20\}}
\end{aligned}
$$
이다. 이것의 경계는
$$
\begin{aligned}
&(e_{\{12\}} - e_{\{8\}}) - (e_{\{12\}} - e_{\{4\}}) \\
&\quad + (e_{\{20\}} - e_{\{4\}}) - (e_{\{20\}} - e_{\{16\}}) \\
&= e_{\{16\}} - e_{\{8\}}
\end{aligned}
$$
이다. 한편 $\partial_1(x) = e_{\{2\}} - e_{\{-2\}}$이고 $\lambda^K_0$은 이것을 $e_{\{16\}} - e_{\{8\}}$로 보내므로 둘은 같다.

**3.** $\ell_K$의 값은 $8$, $4$, $16$, $12$, $20$에서 차례로 $-2$, $1$, $2$, $1$, $2$이다. $\{4, 12\}$와 $\{16, 20\}$에서는 두 꼭짓점의 값이 같으므로 퇴화하고, $(8, 12)$는 $(-2, 1)$로, $(4, 20)$은 $(1, 2)$로 간다. 따라서 상은 $e_{\{-2,1\}} + e_{\{1,2\}} = x$이다.

**4.** $w = c(\sigma)$이면 $\operatorname{top}(\{w\}) = \sigma$이므로 [[cone-carrier-lemma|뿔 운반 보조정리]]의 (3)의 (b)에 의해
$$
\begin{aligned}
y_{\{w\}} &= \lambda^K_0(e_{\{\ell_K(w)\}}) - e_{\{w\}} \\
&= e_{\{c(\{\max \sigma\})\}} - e_{\{w\}}
\end{aligned}
$$
에 꼭짓점 $w = c(\sigma)$의 뿔 연산자를 쓴 것이 $h_0(e_{\{w\}})$이다. $\sigma$가 원소 하나이면 $y_{\{w\}} = 0$이므로 $h_0(e_{\{8\}}) = h_0(e_{\{4\}}) = h_0(e_{\{16\}}) = 0$이다. $w = 12$이면 $y = e_{\{4\}} - e_{\{12\}}$이고, 뿔 연산자는 $e_{\{4\}}$를 $[12, 4] = -e_{\{4,12\}}$로, $e_{\{12\}}$를 $0$으로 보내므로 $h_0(e_{\{12\}}) = -e_{\{4,12\}}$이다. $w = 20$이면 $y = e_{\{16\}} - e_{\{20\}}$이고 $h_0(e_{\{20\}}) = [20, 16] = -e_{\{16,20\}}$이다.
:::

:::exercise[세분한 복합체의 순환]
$K$가 단체 복합체이고 $p$가 정수라 하자.
1. $z \in Z_p(K; R)$가 $K$의 $p$-경계인 것은 정확히 $\lambda^K_p(z)$가 $\operatorname{Sd} K$의 $p$-경계일 때임을 보여라.
2. $z' \in Z_p(\operatorname{Sd} K; R)$이면 $\lambda^K_p(((\ell_K)_\#)_p(z')) - z'$은 $\operatorname{Sd} K$의 $p$-경계임을 보여라.
3. $K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체이고 $R = \mathbb{Z}$일 때, $z' = \partial_2(e_{\{1,5,21\}})$은 $\operatorname{Sd} K$의 $1$-순환이지만 어떤 $x \in C_1(K)$에서도 $z' = \lambda^K_1(x)$가 아님을 보여라.
:::

:::solution
**1.** $z$의 호몰로지류를 $H_p(\lambda^K)$로 보낸 것은 $\lambda^K_p(z)$의 호몰로지류이다. [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (3)에 의해 $H_p(\lambda^K)$는 동형사상이므로, $z$의 류가 영원인 것은 정확히 $\lambda^K_p(z)$의 류가 영원일 때이다. [[simplicial-homology|단체 호몰로지]]의 (2)에 의해 순환의 류가 영원인 것은 그 순환이 경계인 것과 같다.

**2.** 같은 항목의 (2)의 사슬 호모토피 $h$에 대한 식을 $z'$에 쓰면, $\partial_p(z') = 0$이므로
$$
\begin{aligned}
&\lambda^K_p(((\ell_K)_\#)_p(z')) - z' \\
&\quad = \partial_{p+1}(h_p(z')) + h_{p-1}(\partial_p(z')) \\
&\quad = \partial_{p+1}(h_p(z'))
\end{aligned}
$$
이다.

**3.** $\{1, 5, 21\}$은 깃발 $(\{0\}, \{0, 1\}, \{0, 1, 2\})$이 주는 단체이고
$$
z' = e_{\{5,21\}} - e_{\{1,21\}} + e_{\{1,5\}}
$$
이다. 경계는 순환이므로 $z'$은 $1$-순환이다. $x \in C_1(K)$이면 $\lambda^K_1(x)$는 $\sigma \in K^{(1)}$에 대한 $x(\sigma) \lambda^K_1(e_\sigma)$의 합이고, [[subdivision-chain-map|세분 사슬 사상]]의 (3)에 의해 $\lambda^K_1(e_\sigma)$는 꼭대기 단체가 $\sigma$가 아닌 $1$-단체에서 값이 $0$이다. $\{1, 21\}$의 꼭대기 단체는 $\{0, 1, 2\}$이고 이것은 $1$-단체가 아니므로 $\lambda^K_1(x)$의 $\{1, 21\}$에서의 값은 늘 $0$이다. 그런데 $z'$의 그 값은 $-1$이다.
:::

:::exercise[차원이 작은 뿔 운반자]
$K$, $L$이 단체 복합체이고, $(\Phi, a)$가 $K$에서 $L$로의 뿔 운반자이며, 사슬 사상 $f, g : C(K; R) \to C(L; R)$를 둘 다 운반하고 $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$이라 하자.
1. $p \ge 0$인 모든 정수 $p$와 모든 $s \in K^{(p)}$에서 $\Phi(s)$에 $(p + 1)$-단체가 없으면 $f = g$임을 보여라.
2. $f : C(K; R) \to C(K; R)$가 사슬 사상이고 $\varepsilon^K \circ f_0 = \varepsilon^K$이며, $p \ge 0$인 모든 정수 $p$와 모든 $\sigma \in K^{(p)}$에서 $f_p(e_\sigma)$가 $\Delta_\sigma$ 안에 있다고 하자. $f$는 항등 사슬 사상임을 보여라.
3. $L$이 $\{0, 1\}$ 위의 꽉 찬 단체이고 $K = \{\{0\}\}$일 때, 1의 결론이 거짓이 되는 $f$, $g$와 뿔 운반자를 들어라.
:::

:::solution
**1.** [[cone-carrier-lemma|뿔 운반 보조정리]]의 (3)의 $h$를 잡자. $p \ge 0$이고 $s \in K^{(p)}$이면 (3)의 (ii)에 의해 $h_p(e_s)$는 $\Phi(s)$ 안에 있는 $(p+1)$-사슬이다. $\Phi(s)$에 $(p+1)$-단체가 없으므로 $h_p(e_s)$의 값은 $L$의 모든 $(p+1)$-단체에서 $0$이고, $h_p(e_s) = 0$이다. $R$-준동형은 기저에서의 값으로 정해지므로 $p \ge 0$에서 $h_p$는 영 준동형이고, $p < 0$에서도 그렇다. $h$는 $f$에서 $g$로의 사슬 호모토피이므로 모든 $p$에서
$$
\begin{aligned}
&g_p - f_p \\
&\quad = \partial^L_{p+1} \circ h_p + h_{p-1} \circ \partial^K_p
\end{aligned}
$$
이고, 오른쪽은 영 준동형이다. 따라서 $f = g$이다.

**2.** $\sigma \in K$에서 $\Phi(\sigma) = \Delta_\sigma$, $a(\sigma) = \min \sigma$로 두자. [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (5)에 의해 꽉 찬 단체는 모든 꼭짓점에서 뿔 조건을 만족하고, $\tau \subseteq \sigma$이면 $\Delta_\tau \subseteq \Delta_\sigma$이므로 $(\Phi, a)$는 $K$에서 $K$로의 뿔 운반자이다. 이것은 가정에 의해 $f$를, $e_\sigma$가 $\Delta_\sigma$ 안에 있으므로 항등 사슬 사상을 운반한다. $\sigma \in K^{(p)}$이면 $\Delta_\sigma$의 단체는 원소가 $p + 1$개 이하이므로 $\Delta_\sigma$에 $(p+1)$-단체는 없다. 첨가 사상의 조건도 가정이므로 1에 의해 $f$는 항등 사슬 사상이다.

**3.** $\Phi(\{0\}) = L$, $a(\{0\}) = 0$으로 둔다. $K$의 단체는 하나뿐이므로 (단조) 조건은 저절로 성립하고, $L$은 꽉 찬 단체이므로 (뿔) 조건도 성립한다. $f$, $g$를 $0$을 각각 $0$, $1$로 보내는 단체 사상 $K \to L$이 유도하는 사슬 사상이라 하자. 두 사슬 사상의 값은 모두 $L$ 안에 있고, [[contiguous-simplicial-maps|인접한 단체 사상]]의 (4)의 (i)에 의해 첨가 사상과의 합성은 둘 다 $\varepsilon^K$이다. 그러나 $R$에서 $1 \ne 0$이면(예컨대 $R = \mathbb{Z}$) $f_0(e_{\{0\}}) = e_{\{0\}} \ne e_{\{1\}} = g_0(e_{\{0\}})$이다. $\Phi(\{0\})$에 $1$-단체 $\{0, 1\}$이 있어 1의 가정이 깨졌다.
:::

:::exercise[단체마다 꼭짓점을 고르는 함수]
$K$가 단체 복합체이고, 함수 $g : V(\operatorname{Sd} K) \to V(K)$가 모든 $\sigma \in K$에서 $g(c(\sigma)) \in \sigma$를 만족한다고 하자.
1. 모든 $s \in \operatorname{Sd} K$에서 $g(s) \subseteq \operatorname{top}(s)$임을 보이고, $g$가 $\operatorname{Sd} K$에서 $K$로의 단체 사상이며 $\ell_K$와 인접함을 보여라.
2. $g_\# \circ \lambda^K$가 $C(K; R)$의 항등 사슬 사상임을 보여라.
3. $p \ge 0$이 정수이고 $\sigma \in K^{(p)}$라 하자. $\operatorname{top}(s) = \sigma$이고 $g(s) = \sigma$인 $\operatorname{Sd} K$의 $p$-단체 $s$는 정확히 하나임을 $p$에 대한 귀납으로 보여라.
:::

:::solution
**1.** $s \in \operatorname{Sd} K$의 꼭짓점은 $c(\tau)$($\tau \in K$)의 꼴이고 [[barycentric-subdivision|무게중심 세분]]의 (3)의 (ii)에 의해 $\tau \subseteq \operatorname{top}(s)$이다. $g(c(\tau)) \in \tau$이므로 $g(s) \subseteq \operatorname{top}(s)$이다. $g(s)$는 $K$의 단체 $\operatorname{top}(s)$의 공집합이 아닌 부분집합이므로 $K$의 단체이고, $g$는 단체 사상이다. [[last-vertex-map|마지막 꼭짓점 사상]]의 (1)에 의해 $\ell_K(s) \subseteq \operatorname{top}(s)$이므로 $g(s) \cup \ell_K(s)$도 $\operatorname{top}(s)$의 공집합이 아닌 부분집합이고 $K$의 단체이다. 따라서 $g$와 $\ell_K$는 인접한다.

**2.** 문제 '차원이 작은 뿔 운반자'의 2를 $f = g_\# \circ \lambda^K$에 쓴다. $\sigma \in K^{(p)}$라 하자. [[subdivision-chain-map|세분 사슬 사상]]의 (2)의 (i)에 의해 $\lambda^K_p(e_\sigma)$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있으므로 $s \in \operatorname{Sd} \Delta_\sigma$인 $e_s$들의 결합이다. 그런 $s$에서 $\operatorname{top}(s) \subseteq \sigma$이므로 1에 의해 $g(s) \subseteq \sigma$이고, $(g_\#)_p(e_s)$는 $0$이거나 $e_{g(s)}$, $-e_{g(s)}$ 가운데 하나이므로([[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (3)) $\Delta_\sigma$ 안에 있다. 따라서 $f_p(e_\sigma)$는 $\Delta_\sigma$ 안에 있다. 또 [[contiguous-simplicial-maps|인접한 단체 사상]]의 (4)의 (i)과 세분 사슬 사상의 (4)에 의해
$$
\begin{aligned}
\varepsilon^K \circ (g_\#)_0 \circ \lambda^K_0 &= \varepsilon^{\operatorname{Sd} K} \circ \lambda^K_0 \\
&= \varepsilon^K
\end{aligned}
$$
이다. 그러므로 $f$는 항등 사슬 사상이다.

**3.** $p = 0$이면 $\sigma = \{v\}$이고 $\operatorname{top}(s) = \{v\}$인 $0$-단체는 $\{c(\{v\})\}$ 하나이며 $g(c(\{v\})) = v$이다.

$p \ge 1$이고 $p - 1$에서 성립한다고 하자. $v = g(c(\sigma))$, $\sigma' = \sigma - \{v\}$로 둔다. $s$가 조건을 만족한다고 하고 깃발 $(\sigma_0, \dots, \sigma_p)$로 $s = \{c(\sigma_0), \dots, c(\sigma_p)\}$라 쓰자. $\sigma_p = \sigma$는 원소가 $p + 1$개이고 항이 진부분집합으로 이어지므로 $\sigma_{p-1}$의 원소는 $p$개이다. $s' = s - \{c(\sigma)\}$는 $\operatorname{top}(s') = \sigma_{p-1}$인 $(p-1)$-단체이고 $g(s) = g(s') \cup \{v\} = \sigma$이므로 $\sigma' \subseteq g(s') \subseteq \sigma_{p-1}$이다. $\sigma'$과 $\sigma_{p-1}$은 원소가 둘 다 $p$개이므로 $\sigma' = g(s') = \sigma_{p-1}$이다. 곧 $s'$은 $\sigma'$에 대하여 조건을 만족하는 $(p-1)$-단체이고, 귀납 가정에 의해 하나로 정해진다. 따라서 $s = s' \cup \{c(\sigma)\}$는 많아야 하나이다.

거꾸로 귀납 가정이 주는 $\sigma'$의 $(p-1)$-단체 $s'$에 $c(\sigma)$를 더한 $s$는, $\sigma'$이 $\sigma$의 진부분집합이므로 깃발이 주는 $p$-단체이고 $\operatorname{top}(s) = \sigma$, $g(s) = \sigma' \cup \{v\} = \sigma$이다. 따라서 그런 $s$는 정확히 하나이다.
:::

:::exercise[거듭 세분한 단체의 꼭짓점에 이름 붙이기]
$V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이고 $p = |V| - 1$, $K = \Delta_V$이며 $N \ge 0$이 정수라 하자. 함수 $g : V(\operatorname{Sd}^N K) \to V$가 다음 조건을 만족한다고 하자.

- $V$의 모든 공집합이 아닌 부분집합 $\tau$와 $\operatorname{Sd}^N \Delta_\tau$의 모든 꼭짓점 $w$에서 $g(w) \in \tau$이다.

$R = \mathbb{Z}$로 둔다.
1. $\operatorname{Sd}^N K$의 모든 $p$-단체에서 $\lambda^{K,N}_p(e_V)$의 값이 $1$이거나 $-1$임을 $N$에 대한 귀납으로 보여라.
2. $g$가 $\operatorname{Sd}^N K$에서 $K$로의 단체 사상이고 $g_\# \circ \lambda^{K,N}$이 항등 사슬 사상임을 보여라.
3. $g(s) = V$인 $\operatorname{Sd}^N K$의 $p$-단체 $s$가 홀수 개임을 보여라.
:::

:::solution
**1.** $N = 0$이면 $K$의 $p$-단체는 $V$ 하나이고 $e_V$의 값은 $1$이다. $N$에서 성립한다고 하고 $J = \operatorname{Sd}^N K$, $\lambda^{K,N}_p(e_V) = \sum_{s \in J^{(p)}} a_s e_s$($a_s \in \{1, -1\}$)라 쓰자. 그러면
$$
\lambda^{K,N+1}_p(e_V) = \sum_{s \in J^{(p)}} a_s\, \lambda^J_p(e_s)
$$
이다. $t$가 $\operatorname{Sd} J = \operatorname{Sd}^{N+1} K$의 $p$-단체라 하자. [[barycentric-subdivision|무게중심 세분]]의 (3)의 (i)에 의해 $|\operatorname{top}(t)| \ge p + 1$이고, [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (1)의 (ii)에 의해 $J$의 차원은 $p$이므로 $\operatorname{top}(t)$는 $J$의 $p$-단체이다. [[subdivision-chain-map|세분 사슬 사상]]의 (3)에 의해 $\lambda^J_p(e_s)$의 $t$에서의 값은 $s = \operatorname{top}(t)$이면 $1$이나 $-1$이고, 다른 $s$이면 $0$이다. 따라서 $t$에서의 값은 $a_{\operatorname{top}(t)}$나 $-a_{\operatorname{top}(t)}$이고, $N + 1$에서도 성립한다.

**2.** $s \in \operatorname{Sd}^N K$이면 $g(s)$는 $V$의 공집합이 아닌 부분집합이므로 $K$의 단체이고, $g$는 단체 사상이다. 문제 '차원이 작은 뿔 운반자'의 2를 $f = g_\# \circ \lambda^{K,N}$에 쓰자. $q \ge 0$이고 $\tau \in K^{(q)}$이면 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (4)의 (ii)에 의해 $\lambda^{K,N}_q(e_\tau)$는 $\operatorname{Sd}^N \Delta_\tau$ 안에 있다. $s \in \operatorname{Sd}^N \Delta_\tau$이면 조건에 의해 $g(s) \subseteq \tau$이고, $(g_\#)_q(e_s)$는 $0$이거나 $e_{g(s)}$, $-e_{g(s)}$ 가운데 하나이므로 $\Delta_\tau$ 안에 있다. 따라서 $f_q(e_\tau)$는 $\Delta_\tau$ 안에 있다. 같은 항목의 (4)의 (i)과 [[contiguous-simplicial-maps|인접한 단체 사상]]의 (4)의 (i)에 의해 $\varepsilon^K \circ f_0 = \varepsilon^K$이다. 그러므로 $f$는 항등 사슬 사상이다.

**3.** $J = \operatorname{Sd}^N K$의 $p$-단체 $s$에서 $(g_\#)_p(e_s)$는 $|g(s)| < p + 1$이면 $0$이고, 그렇지 않으면 $g(s) = V$이며 값은 $e_V$나 $-e_V$이다. 1과 2에 의해
$$
\begin{aligned}
e_V &= (g_\#)_p(\lambda^{K,N}_p(e_V)) \\
&= \sum_{s \in J^{(p)},\ g(s) = V} b_s\, e_V
\end{aligned}
$$
이고 $b_s \in \{1, -1\}$이다. 따라서 $g(s) = V$인 $s$마다 하나씩인 $1$이나 $-1$들의 합이 $1$이다. $1$과 $-1$은 모두 홀수이므로 $n$개의 합은 $n$과 홀짝이 같고, 합 $1$이 홀수이므로 $n$은 홀수이다. 특히 그런 $s$가 적어도 하나 있다.
:::

:::exercise[단체 사상의 세분과 세분 사슬 사상]
$f : K \to L$이 단체 사상이고 $\operatorname{Sd} f : \operatorname{Sd} K \to \operatorname{Sd} L$이 [[barycentric-subdivision-examples|무게중심 세분의 예]]의 (4)의 것이라 하자.
1. 사슬 사상으로서 $(\operatorname{Sd} f)_\# \circ \lambda^K = \lambda^L \circ f_\#$임을 보여라.
2. 모든 정수 $p$에서
   $$
   \begin{aligned}
   &H_p((\ell_L)_\#) \circ H_p((\operatorname{Sd} f)_\#) \\
   &\quad = H_p(f_\#) \circ H_p((\ell_K)_\#)
   \end{aligned}
   $$
   임을 보여라.
3. $\ell_L \circ \operatorname{Sd} f \ne f \circ \ell_K$인 $f$를 들어라.
:::

:::solution
**1.** $\sigma \in K$에서 $\Phi(\sigma) = \operatorname{Sd} \Delta_{f(\sigma)}$, $a(\sigma) = c(f(\sigma))$로 두자. [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (1), (3), (4)에 의해 $\Phi(\sigma)$는 $\operatorname{Sd} L$의 부분 복합체이고 $a(\sigma)$에서 뿔 조건을 만족하며, $\tau \subseteq \sigma$이면 $f(\tau) \subseteq f(\sigma)$이므로 $\Phi(\tau) \subseteq \Phi(\sigma)$이다. 곧 $(\Phi, a)$는 $K$에서 $\operatorname{Sd} L$로의 뿔 운반자이다.

$\sigma \in K^{(p)}$라 하자. $\lambda^K_p(e_\sigma)$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있다. $s \in \operatorname{Sd} \Delta_\sigma$이면 무게중심 세분의 예의 (4)의 (i)에 의해
$$
\begin{aligned}
\operatorname{top}((\operatorname{Sd} f)(s)) &= f(\operatorname{top}(s)) \\
&\subseteq f(\sigma)
\end{aligned}
$$
이므로 $(\operatorname{Sd} f)(s) \in \operatorname{Sd} \Delta_{f(\sigma)}$이다. 따라서 $(\operatorname{Sd} f)_\# \circ \lambda^K$는 $e_\sigma$를 $\Phi(\sigma)$ 안의 사슬로 보낸다. 한편 $(f_\#)_p(e_\sigma)$는 $0$이거나 $e_{f(\sigma)}$, $-e_{f(\sigma)}$ 가운데 하나이므로, [[subdivision-chain-map|세분 사슬 사상]]의 (2)의 (i)에 의해 $\lambda^L \circ f_\#$도 $e_\sigma$를 $\Phi(\sigma)$ 안의 사슬로 보낸다. 곧 $(\Phi, a)$는 두 사슬 사상을 모두 운반한다.

세분 사슬 사상의 (4)와 [[contiguous-simplicial-maps|인접한 단체 사상]]의 (4)의 (i)에 의해 두 사슬 사상의 $0$차 사상에 $\varepsilon^{\operatorname{Sd} L}$을 합성한 것은 둘 다 $\varepsilon^K$이다. $|f(\sigma)| \le p + 1$이므로 $\operatorname{Sd} \Delta_{f(\sigma)}$의 차원은 $p$ 이하이고 $(p+1)$-단체가 없다. 문제 '차원이 작은 뿔 운반자'의 1에 의해 두 사슬 사상은 같다.

**2.** 1에서 $H_p((\operatorname{Sd} f)_\#) \circ H_p(\lambda^K) = H_p(\lambda^L) \circ H_p(f_\#)$이다. [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (3)에 의해 $H_p((\ell_K)_\#)$는 $H_p(\lambda^K)$의, $H_p((\ell_L)_\#)$는 $H_p(\lambda^L)$의 역함수이다. 등식의 왼쪽에 $H_p((\ell_L)_\#)$를, 오른쪽에 $H_p((\ell_K)_\#)$를 합성하면 결론을 얻는다.

**3.** $K = L$을 $\{0, 1\}$ 위의 꽉 찬 단체라 하고 $f(0) = 1$, $f(1) = 0$으로 두자. $5 = c(\{0, 1\})$이고 $f(\{0, 1\}) = \{0, 1\}$이므로 $(\operatorname{Sd} f)(5) = 5$이고 $\ell_L((\operatorname{Sd} f)(5)) = 1$이다. 그런데 $f(\ell_K(5)) = f(1) = 0$이다.
:::

:::exercise[둘레의 두 사슬 사상과 뿔 운반자]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하고 $R = \mathbb{Z}$로 둔다. $k : P \to P$를 모든 꼭짓점을 $0$으로 보내는 단체 사상이라 하자.
1. $\varepsilon^P \circ (k_\#)_0 = \varepsilon^P$임을 확인하라.
2. 항등 사슬 사상 $i_{C(P)}$와 $k_\#$를 함께 운반하는 $P$에서 $P$로의 뿔 운반자는 없음을 보여라.
3. 1의 등식만으로 두 사슬 사상 $i_{C(P)}$와 $k_\#$가 사슬 호모토픽이라고 할 수 있는가?
:::

:::solution
**1.** 모든 $v \in V(P)$에서 $(k_\#)_0(e_{\{v\}}) = e_{\{0\}}$이고 $\varepsilon^P(e_{\{0\}}) = 1 = \varepsilon^P(e_{\{v\}})$이다. 두 $R$-준동형이 기저에서 같으므로 등식이 성립한다.

**2.** 그런 뿔 운반자가 있다고 하자. 1에 의해 [[cone-carrier-lemma|뿔 운반 보조정리]]의 (3)의 가정이 모두 성립하므로 (4)에 의해 $H_1(i_{C(P)}) = H_1(k_\#)$이다. 왼쪽은 $H_1(P)$의 항등함수이다. [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (3)에 의해 $(k_\#)_1$은 영 준동형이므로 오른쪽은 영 준동형이다. 따라서 $H_1(P)$는 영가군이어야 한다. 그러나 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $H_1(P) \cong \mathbb{Z}$이므로 모순이다.

**3.** 할 수 없다. 두 사슬 사상이 사슬 호모토픽이면 [[chain-homotopy|사슬 호모토피]]의 (1)의 (i)에 의해 $H_1(i_{C(P)}) = H_1(k_\#)$인데, 이것은 2에서 본 대로 거짓이다. 뿔 운반 보조정리의 (5)는 같은 뿔 운반자가 운반하는 두 사슬 사상에서만 이 등식으로 사슬 호모토픽인 것을 판정한다.
:::
