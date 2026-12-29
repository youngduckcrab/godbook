---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-lie-groups
    loc: "Theorem 11.18, p. 65 — 문제 '두 기약 표현 사이의 선형사상의 공간'과 겹친다(출처는 텐서곱 V_m ⊗ V_n의 분해를 지표로 증명하고, 문제는 선형사상 공간 위의 표현의 분해를 고유공간의 차원으로 구한다)"
  - ref: etingof-lie-groups
    loc: "Theorem 18.4, p. 91 — 문제 '곱의 미분법과 닮은 등식을 만족하는 사상'의 2와 겹친다(출처의 정리 H¹(g, V) = 0을 풀어 쓴 것이고, 문제는 바일의 정리에서 이끌어 낸다)"
added: 2026-12-29
---

:::exercise[두 블록으로 넣은 sl₂의 16차원 표현]
$A \in \mathfrak{sl}_2(\mathbb{C})$에 대하여 $\rho(A) = \begin{pmatrix} A & O \\ O & A \end{pmatrix} \in \mathfrak{gl}_4(\mathbb{C})$라 하고, $B \in M_{4 \times 4}(\mathbb{C})$에서의 값이
$$
\sigma(A)(B) = \rho(A)B - B\rho(A)
$$
인 사상을 $\sigma(A)$라 하자. $V = M_{4 \times 4}(\mathbb{C})$로 둔다.

1. $(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현임을 보이고, 정수 $j$마다 $\dim_{\mathbb{C}} V_{(j)}$를 구하라.
2. $(V, \sigma)$를 $\mathcal{V}_m$들의 직합으로 나타내라.
3. 불변 벡터 전체의 공간의 차원을 2에서 구하고, 불변 벡터를 직접 구하여 확인하라.
:::

:::solution
**1.** $\rho$는 블록마다 곱해지므로 리 대수 준동형이고, $\sigma$는 $\rho$와 $\mathfrak{gl}_4(\mathbb{C})$의 딸림 표현의 합성이다. 따라서 $\sigma$는 표현이다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (2)의 (iii), (iv)).

$\rho(H) = \operatorname{diag}(1, -1, 1, -1)$이다. 그 대각성분을 $d_1, \dots, d_4$라 하고 $E_{k,l}$을 $(k, l)$ 성분만 $1$이고 나머지가 $0$인 $4 \times 4$ 행렬이라 하면 $\sigma(H)E_{k,l} = (d_k - d_l)E_{k,l}$이다. $E_{k,l}$ 열여섯 개는 $V$의 기저이므로 쌍 $(k, l)$의 개수를 세면
$$
\begin{gathered}
\dim_{\mathbb{C}} V_{(0)} = 8, \\
\dim_{\mathbb{C}} V_{(2)} = \dim_{\mathbb{C}} V_{(-2)} = 4
\end{gathered}
$$
이고 나머지 $j$에서는 $0$이다.

**2.** [[decomposition-of-sl2-representations|sl₂(ℂ)의 표현의 분해]]의 (3)에 의해 $\mathcal{V}_2$는 $4 - 0 = 4$번, $\mathcal{V}_0$은 $8 - 4 = 4$번 나오고, 다른 $m$은 나오지 않는다. 곧 $(V, \sigma)$는 $\mathcal{V}_2$ 네 개와 $\mathcal{V}_0$ 네 개의 직합과 동형이다. 차원도 $4 \cdot 3 + 4 \cdot 1 = 16$으로 맞는다.

**3.** $m \ge 1$이면 $\mathcal{V}_m$의 불변 벡터 전체는 불변 부분공간이고 $\mathcal{V}_m$ 전체가 아니므로 $\{0\}$이다. $\mathcal{V}_0$의 벡터는 모두 불변이다. 직합의 벡터가 불변인 것은 정확히 모든 성분이 불변일 때이므로 불변 벡터 전체의 공간은 $4$차원이다.

직접 구하자. $B$를 $2 \times 2$ 블록 $B_{1,1}, B_{1,2}, B_{2,1}, B_{2,2}$로 나누면 $B$가 불변 벡터인 것은 정확히 네 블록이 모두 $\mathfrak{sl}_2(\mathbb{C})$의 모든 행렬과 교환할 때이다. $\mathfrak{sl}_2(\mathbb{C})$의 표준 표현은 기약이므로 [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]의 (2)에 의해 그런 블록은 $I_2$의 스칼라배이다. 따라서 불변 벡터는
$$
\begin{pmatrix} aI_2 & bI_2 \\ cI_2 & dI_2 \end{pmatrix} \quad (a, b, c, d \in \mathbb{C})
$$
이고 공간의 차원은 $4$이다.
:::

:::exercise[두 기약 표현 사이의 선형사상의 공간]
$m$, $n$이 $0 \le m \le n$인 정수라 하고, $\mathcal{V}_m$에서 $\mathcal{V}_n$으로의 선형사상 공간 위의 표현 $(L(\mathbb{C}^{m+1}, \mathbb{C}^{n+1}), L(\sigma_m, \sigma_n))$을 $(W, \tau)$로 쓰자.

1. $0$ 이상인 정수 $j$에 대하여 $W_{(j)}$의 차원을 구하라.
2. 다음을 보여라.
   $$
   (W, \tau) \cong \bigoplus_{i=0}^{m} \mathcal{V}_{n-m+2i}
   $$
3. $\mathcal{V}_0$이 $(W, \tau)$에 나오는 횟수를 $m = n$일 때와 $m < n$일 때로 나누어 말하고, 슈어 보조정리와 맞는지 확인하라.
:::

:::solution
**1.** $\mathcal{V}_m$의 표준 모형의 기저를 $u_0, \dots, u_m$, $\mathcal{V}_n$의 것을 $u'_0, \dots, u'_n$이라 하고, $u_k$를 $u'_l$로, 나머지 $u_i$를 $0$으로 보내는 선형사상을 $T_{k,l}$이라 하자. $T_{k,l}$ 전체는 $W$의 기저이고
$$
\begin{aligned}
&\tau(H)T_{k,l} \\
&= \sigma_n(H) \circ T_{k,l} - T_{k,l} \circ \sigma_m(H) \\
&= \bigl((n - 2l) - (m - 2k)\bigr)T_{k,l}
\end{aligned}
$$
이다. 따라서 $\dim_{\mathbb{C}} W_{(j)}$는 $b - a = j$이고 $a \in \{-m, -m + 2, \dots, m\}$, $b \in \{-n, -n + 2, \dots, n\}$인 쌍 $(a, b)$의 개수이다.

$j - (n - m)$이 홀수이면 그런 쌍은 없다. 짝수라 하자. $a$를 정하면 $b = a + j$이고, 이 $b$는 $n$과 홀짝이 같으며 $b \ge -m \ge -n$이다. 따라서 조건은 $a \le n - j$뿐이다. $a$의 개수를 세면 $\dim_{\mathbb{C}} W_{(j)}$는
$$
\begin{cases}
m + 1 & (j \le n - m) \\
0 & (j > n + m) \\
\frac{m + n - j}{2} + 1 & (\text{그 밖의 } j)
\end{cases}
$$
이다. 셋째 식은 $j = n - m$에서도 맞는다.

**2.** [[decomposition-of-sl2-representations|sl₂(ℂ)의 표현의 분해]]의 (3)에 의해 $\mathcal{V}_j$가 나오는 횟수는 $\dim_{\mathbb{C}} W_{(j)} - \dim_{\mathbb{C}} W_{(j+2)}$이다. $j - (n - m)$이 짝수인 $j \ge 0$만 보면 된다. $j < n - m$이면 $j + 2 \le n - m$이므로 $(m + 1) - (m + 1) = 0$이다. $n - m \le j \le n + m - 2$이면 셋째 식의 차이로 $1$이다. $j = n + m$이면 $1 - 0 = 1$이고, $j > n + m$이면 $0$이다. 따라서 $j = n - m, n - m + 2, \dots, n + m$이 한 번씩 나온다.

차원을 보면 $\sum_{i=0}^{m}(n - m + 2i + 1) = (m + 1)(n + 1)$로 맞는다.

**3.** 2에 의해 $\mathcal{V}_0$은 $m = n$이면 한 번, $m < n$이면 $0$번 나온다. $j \ge 1$인 $\mathcal{V}_j$는 기약이고 자명하지 않아 $\{0\}$ 아닌 불변 벡터가 없으므로, 이 횟수는 $(W, \tau)$의 불변 벡터 전체의 공간의 차원이다. 불변 벡터는 $\mathcal{V}_m$에서 $\mathcal{V}_n$으로의 얽힘 사상이다([[constructions-of-lie-algebra-representations|리 대수의 표현의 몫, 직합, 쌍대]]의 (4)의 (ii)). [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]의 (3)에 의해 그 공간은 두 표현이 동형일 때, 곧 $m = n$일 때 $1$차원이고 아니면 $0$차원이다. 두 결과가 맞는다.
:::

:::exercise[불변 벡터와 나머지]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $(V, \sigma)$가 $L$의 표현이라 하자. $V^L$은 불변 벡터 전체이고, $V_+$는 모든 $\sigma(x)v$($x \in L$, $v \in V$)의 유한 합 전체로 된 부분공간이다.

1. $V$가 $V^L$, $V_+$의 내부 직합임을 보여라.
2. $(W, \tau)$도 $L$의 표현이고 $T : V \to W$가 전사인 얽힘 사상이면 $\{Tv : v \in V^L\} = W^L$임을 보여라.
3. $L$이 $1$차원 가환 리 대수이면 1과 2가 모두 거짓일 수 있음을 보여라.
:::

:::solution
**1.** [[weyl-complete-reducibility-theorem|바일의 완전 가약성 정리]]의 (2)에 의해 $V$는 기약인 불변 부분공간 $W_1, \dots, W_k$의 내부 직합이다. $W_i$의 $L$ 위의 작용이 자명한 $i$ 전체를 $K$, 나머지 $i$ 전체를 $K'$이라 하자.

$i \in K'$이면 $W_i$의 불변 벡터 전체는 $W_i$의 불변 부분공간이고 $W_i$ 전체가 아니므로 $\{0_V\}$이다. 또 $\sigma(x)v$($v \in W_i$)의 유한 합 전체는 $W_i$의 불변 부분공간이고 $\{0_V\}$이 아니므로 $W_i$ 전체이다.

$v = \sum_i w_i$($w_i \in W_i$)이면 $\sigma(x)v = \sum_i \sigma(x)w_i$이고 $\sigma(x)w_i \in W_i$이다. 따라서 $v \in V^L$인 것은 정확히 모든 $w_i$가 불변일 때이고, $V^L$은 $i \in K$인 $W_i$들의 합이다. 같은 식에서 $V_+$는 $i \in K'$인 $W_i$들의 합이다. 따라서 $V$는 $V^L$, $V_+$의 내부 직합이다.

**2.** $v \in V^L$이면 $\tau(x)Tv = T\sigma(x)v = 0_W$이므로 $Tv \in W^L$이다. 거꾸로 $w \in W^L$이라 하자. $w = Tv$인 $v \in V$를 잡고 1에 따라 $v = v_0 + v_1$($v_0 \in V^L$, $v_1 \in V_+$)로 쓴다. $T\sigma(x)u = \tau(x)Tu$이므로 $Tv_1 \in W_+$이다. 한편 $Tv_1 = w - Tv_0 \in W^L$이다. 1을 $W$에 쓰면 $W^L \cap W_+ = \{0_W\}$이므로 $Tv_1 = 0_W$이고 $w = Tv_0$이다.

**3.** $L = \mathbb{C}$(가환)이고 $V = \mathbb{C}^2$이며 $\sigma(c)e_1 = 0$, $\sigma(c)e_2 = ce_1$이라 하자. $L$이 $1$차원이므로 $\sigma$는 표현이다. $V^L = V_+ = \operatorname{span}_{\mathbb{C}}(e_1)$이므로 1이 거짓이다. $W = V/\operatorname{span}_{\mathbb{C}}(e_1)$의 몫 표현은 자명하므로 $W^L = W$는 $1$차원이다. 그런데 표준 준동형 $V \to W$는 $V^L$을 영벡터로 보낸다. 따라서 2도 거짓이다.
:::

:::exercise[곱의 미분법과 닮은 등식을 만족하는 사상]
$L$이 $\mathbb{C}$ 위의 리 대수이고 $(V, \sigma)$가 $L$의 표현이며 $f : L \to V$가 선형사상이라 하자. $W = V \oplus \mathbb{C}$의 원소를 $(v, c)$로 쓰고, $x \in L$에 대하여
$$
\tau(x)(v, c) = (\sigma(x)v + cf(x), \, 0)
$$
으로 $\tau(x) \in L(W, W)$를 정한다.

1. $(W, \tau)$가 $L$의 표현인 것은 정확히 모든 $x, y \in L$에서
   $$
   \begin{aligned}
   f([x, y]) &= \sigma(x)f(y) \\
   &\quad - \sigma(y)f(x)
   \end{aligned}
   $$
   일 때임을 보여라.
2. $L$이 유한차원 반단순이고 $f$가 1의 등식을 만족하면, 모든 $x \in L$에서 $f(x) = \sigma(x)v$인 $v \in V$가 있음을 보여라.
3. 2에서 유한차원 반단순 리 대수의 미분은 모두 내부 미분이라는 것을 이끌어 내라.
4. $L$이 $1$차원 가환 리 대수이면 2가 거짓일 수 있음을 보여라.
:::

:::solution
**1.** $\tau$는 선형사상이다. $\tau(x)\tau(y)(v, c) = (\sigma(x)\sigma(y)v + c\sigma(x)f(y), 0)$이므로
$$
\begin{aligned}
&[\tau(x), \tau(y)](v, c) \\
&\quad = \bigl(\sigma([x, y])v + cg(x, y), \, 0\bigr), \\
&g(x, y) = \sigma(x)f(y) - \sigma(y)f(x)
\end{aligned}
$$
이다. 이것이 모든 $(v, c)$에서 $\tau([x, y])(v, c) = (\sigma([x, y])v + cf([x, y]), 0)$과 같은 것은 정확히 $f([x, y]) = g(x, y)$일 때이다.

**2.** $V' = \{(v, 0) : v \in V\}$은 $W$의 $\tau$-불변 부분공간이다. [[weyl-complete-reducibility-theorem|바일의 완전 가약성 정리]]의 (1)에 의해 $W$가 $V'$, $U$의 내부 직합이 되는 $\tau$-불변 부분공간 $U$가 있다. $\dim_{\mathbb{C}} U = 1$이고 $U$는 $V'$에 포함되지 않으므로, $U$는 둘째 성분이 $1$인 원소를 갖는다. 그것을 $(-v, 1)$로 쓰자. 모든 $x \in L$에서
$$
\tau(x)(-v, 1) = (f(x) - \sigma(x)v, \, 0)
$$
은 $U$와 $V'$에 모두 속하므로 영벡터이다. 곧 $f(x) = \sigma(x)v$이다.

**3.** $D$가 $L$의 미분이라 하고 $(V, \sigma) = (L, \operatorname{ad})$, $f = D$로 둔다.
$$
\begin{aligned}
D[x, y] &= [Dx, y] + [x, Dy] \\
&= [x, Dy] - [y, Dx]
\end{aligned}
$$
이므로 1의 등식이 성립한다. 2에 의해 모든 $x$에서 $Dx = [x, v]$인 $v \in L$이 있고, $D = \operatorname{ad}(-v)$이다.

**4.** $L = \mathbb{C}$(가환)이고 $(V, \sigma)$가 $\mathbb{C}$ 위의 자명한 표현이며 $f = i_{\mathbb{C}}$라 하자. 1의 등식은 양쪽이 모두 $0$이라 성립한다. 그러나 $\sigma(x)v$는 언제나 $0$이므로 $f(x) = \sigma(x)v$인 $v$는 없다.
:::

:::exercise[sl₂의 표현의 대각합 형식]
$(\mathbb{C}^{m+1}, \sigma_m)$은 표준 모형 $\mathcal{V}_m$이다.

1. $0$ 이상인 모든 정수 $m$에서
   $$
   \begin{aligned}
   &\sum_{k=0}^{m}(m - 2k)^2 \\
   &\quad = \frac{m(m + 1)(m + 2)}{3}
   \end{aligned}
   $$
   임을 보여라.
2. 모든 $A, B \in \mathfrak{sl}_2(\mathbb{C})$에서
   $$
   \begin{aligned}
   &b_{\sigma_m}(A, B) \\
   &= \frac{m(m + 1)(m + 2)}{6}\operatorname{tr}(AB)
   \end{aligned}
   $$
   임을 보여라.
3. 차원이 같고 대각합 형식도 같지만 서로 동형이 아닌 $\mathfrak{sl}_2(\mathbb{C})$의 두 표현을 찾아라.
:::

:::solution
**1.** 왼쪽을 $s_m$이라 하자. $s_0 = 0$, $s_1 = 1 + 1 = 2$이고 오른쪽도 $0$, $2$이다. $s_{m+2}$는 $s_m$에 $\pm(m + 2)$의 제곱 둘을 더한 것이므로 $s_{m+2} - s_m = 2(m + 2)^2$이다. 오른쪽의 차이도
$$
\begin{aligned}
&\tfrac{1}{3}(m + 2)\bigl((m + 3)(m + 4) \\
&\qquad\qquad - m(m + 1)\bigr) \\
&\quad = \frac{(m + 2)(6m + 12)}{3} \\
&\quad = 2(m + 2)^2
\end{aligned}
$$
이다. 귀납법에 의해 모든 $m$에서 성립한다.

**2.** $b_{\sigma_m}$은 불변인 대칭 쌍선형 범함수이고 $\mathfrak{sl}_2(\mathbb{C})$는 단순하므로 [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]의 (5)에 의해 $b_{\sigma_m} = c \operatorname{Kil}$인 $c \in \mathbb{C}$가 있다. [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (8)에 의해 $\operatorname{Kil}(A, B) = 4\operatorname{tr}(AB)$이므로 $b_{\sigma_m}(A, B) = 4c\operatorname{tr}(AB)$이다. $A = B = H$를 넣자. $\sigma_m(H)$의 고윳값은 $m - 2k$($0 \le k \le m$)이므로 왼쪽은 $s_m$이고 오른쪽은 $8c$이다. 따라서 $4c = \frac{1}{2}s_m = \frac{1}{6}m(m + 1)(m + 2)$이다.

**3.** 직합의 대각합 형식은 대각합 형식의 합이다. 2에서 $\operatorname{tr}(AB)$에 곱해지는 수는 $m = 0, 1, 2$일 때 $0, 1, 4$이다. $\mathcal{V}_2$ 하나와 $\mathcal{V}_0$ 다섯 개의 직합, 그리고 $\mathcal{V}_1$ 네 개의 직합을 보자. 차원은 $3 + 5 = 8$과 $2 \cdot 4 = 8$로 같고, 대각합 형식은 둘 다 $4\operatorname{tr}(AB)$이다. 그러나 [[decomposition-of-sl2-representations|sl₂(ℂ)의 표현의 분해]]의 (1)의 유일성에 의해 둘은 동형이 아니다.
:::

:::exercise[모든 표현이 완전 가약인 리 대수]
$L$이 $\mathbb{C}$ 위의 유한차원 리 대수라 하자.

1. $L$의 딸림 표현이 완전 가약이면, $L$은 저마다 단순이거나 $1$차원인 아이디얼들의 유한 열의 직합임을 보여라.
2. $L$의 모든 표현이 완전 가약이면 $L$은 반단순임을 보여라.
3. 딸림 표현이 완전 가약이라는 것만으로는 $L$이 반단순이라고 할 수 없음을 보여라.
:::

:::solution
**1.** $\operatorname{ad}$-불변 부분공간은 $L$의 아이디얼이므로([[representation-of-a-lie-algebra|리 대수의 표현]]의 (2)의 (iv)), 가정은 $L$이 아이디얼 $I_1, \dots, I_r$의 직합이고 $L$의 아이디얼로서 $I_k$에 포함된 것이 $\{0_L\}$과 $I_k$뿐이며 $I_k \ne \{0_L\}$이라는 말이다. [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (4)의 (iii)에 의해 리 대수 $I_k$의 아이디얼도 $\{0_L\}$과 $I_k$뿐이다. $I_k$가 가환이 아니면 단순이다. 가환이면 모든 부분공간이 아이디얼이므로 $\dim_{\mathbb{C}} I_k = 1$이다.

**2.** 딸림 표현이 완전 가약이므로 1의 $I_1, \dots, I_r$을 잡는다. $1$차원인 $I_k$가 있다고 하자. $I_k$의 $0_L$ 아닌 원소 $a$를 잡고, $x \in L$의 $I_k$-성분을 $\lambda(x)a$라 하자. 직합의 (4)의 (ii)에 의해 $[x, y]$의 $I_k$-성분은 $x$와 $y$의 $I_k$-성분의 괄호이고 $I_k$는 가환이므로 $\lambda([x, y]) = 0$이다. $Ne_1 = 0$, $Ne_2 = e_1$인 $N \in L(\mathbb{C}^2, \mathbb{C}^2)$에 대하여 $\sigma(x) = \lambda(x)N$으로 두자. $[\sigma(x), \sigma(y)] = o = \sigma([x, y])$이므로 $\sigma$는 $L$의 표현이다.

$\lambda(a) = 1$이므로 $\sigma$-불변인 $1$차원 부분공간은 $N$의 고유벡터가 생성하고, 그것은 $\operatorname{span}_{\mathbb{C}}(e_1)$ 하나뿐이다. $\mathbb{C}^2$ 자신은 기약이 아니므로, 완전 가약이면 서로 다른 $1$차원 불변 부분공간 둘의 내부 직합이어야 한다. 이런 둘은 없으므로 $\sigma$는 완전 가약이 아니다. 이것은 가정에 어긋난다.

따라서 모든 $I_k$가 단순이고, [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (5)에 의해 $L$은 반단순이다. $L = \{0_L\}$이면 $r = 0$인 경우이고 이것도 맞다.

**3.** $L = \mathbb{C}$를 가환 리 대수로 보자. 딸림 표현은 $1$차원 표현이므로 기약이고 완전 가약이다. 그러나 $L$은 가해이고 $\{0_L\}$이 아니므로 반단순이 아니다.
:::
