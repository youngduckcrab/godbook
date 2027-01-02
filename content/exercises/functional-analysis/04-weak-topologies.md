---
written_by: Claude
status: reviewed
sources:
  - ref: ramesh-weak-topologies
    loc: "Exercise 2.18 (p.10) — 문제 '약한 수렴에 노름의 수렴을 더할 때'를 내적공간에서 묻는 것"
  - ref: ramesh-weak-topologies
    loc: "5절 끝의 Exercises (1), (7) (p.19) — (1)은 문제 '영수열의 공간에서 약한 수렴을 좌표로 판정하기'의 1번과 같은 생각, (7)은 문제 '서로 겹치지 않는 봉우리'의 약한 수렴을 포함하는 판정"
added: 2027-01-02
---

:::exercise[좌표마다의 수렴과 노름]
$V = \mathbb{K}^{\mathbb{N}}$이라 하고, $k \in \mathbb{N}$마다 $q_k(x) = |x(k)|$로 둔다. $V$에 반노름들의 집합 $\{q_k : k \in \mathbb{N}\}$이 정하는 위상을 준다.

1. $c_n \in \mathbb{K}$가 어떤 수이든 수열 $(c_n e_n)$이 $0$으로 수렴함을 보여라.
2. $V$ 위의 노름 가운데 이 위상에 대하여 연속인 것이 없음을 보여라.
3. 이 위상이 $V$ 위의 어떤 거리의 거리위상이지만 어떤 노름이 정하는 위상은 아님을 보여라.
:::

:::solution
**1.** $k$를 정하면 $n > k$인 모든 $n$에서 $q_k(c_n e_n) = 0$이다. [[locally-convex-topology|반노름이 정하는 위상]]의 (2)에 의해 $(c_n e_n)$은 $0$으로 수렴한다.

**2.** 연속인 노름 $N : V \to \mathbb{R}$가 있다고 하자. $N(e_n) > 0$이므로 $x_n = N(e_n)^{-1}\,e_n$이 정해지고, 1번에 의해 $(x_n)$은 $0$으로 수렴한다. $N$이 연속이므로 $(N(x_n))$은 $N(0) = 0$으로 수렴해야 하지만 모든 $n$에서 $N(x_n) = 1$이다. 모순이다.

**3.** 모든 $k$에서 $q_k(x) = 0$이면 $x = 0$이므로 반노름들이 점을 가르고, 반노름이 정하는 위상의 (6)에 의해 거리
$$
\begin{aligned}
&d(x, y) \\
&\quad = \sum_{k=1}^{\infty} 2^{-k} \min\{1, |x(k) - y(k)|\}
\end{aligned}
$$
의 거리위상이 이 위상이다. 이 위상이 어떤 노름이 정하는 위상이면 그 노름은 이 위상에 대하여 연속이므로 2번과 어긋난다.
:::

:::exercise[영수열의 공간에서 약한 수렴을 좌표로 판정하기]
$X = \mathrm{c}_0(\mathbb{N})$이라 하자.

1. $X$의 수열 $(x_n)$과 $x \in X$에 대하여, $(x_n)$이 $x$로 약하게 수렴하는 것은 정확히 $(\lVert x_n \rVert_{\ell^\infty})$이 유계이고 모든 $k$에서 $(x_n(k))$가 $x(k)$로 수렴할 때임을 보여라.
2. 다음 수열이 약하게 수렴하는지 판정하라.
   - (i) $x_n = \sum_{k=1}^{n} e_k$
   - (ii) $x_n = \sum_{k=1}^{n} \frac{k}{n}\,e_k$
   - (iii) $x_n = n\,e_n$
3. (ii)에서 $\lVert y \rVert_{\ell^\infty} \le \frac{1}{2}$인 $y \in \operatorname{conv}\{x_n : n \in \mathbb{N}\}$을 하나 찾아라.
:::

:::solution
**1.** 약하게 수렴한다고 하자. $X$는 가분이므로 [[weakly-bounded-sets-are-bounded|범함수마다 유계인 집합]]의 (3)에 의해 노름은 유계이다. $k$번째 좌표를 읽는 사상은 $X'$의 원소이므로 좌표마다 수렴한다.

거꾸로 노름이 유계이고 좌표마다 수렴한다고 하자. 좌표를 읽는 범함수들의 집합을 $\Psi$라 하자. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)로 $X'$을 $\ell^1(\mathbb{N})$으로 보면 $\Psi = \{e_k : k \in \mathbb{N}\}$이고 그 생성 부분공간 $\mathrm{c}_{00}(\mathbb{N})$은 $\ell^1(\mathbb{N})$에서 조밀하다([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (4)). 유계집합 $E = \{x\} \cup \{x_n : n \in \mathbb{N}\}$에서 약위상과 $\Psi$가 정하는 위상은 같으므로([[weak-and-weak-star-topology|약위상과 약\*위상]]의 (8)의 (ii)), $(x_n)$은 $x$로 약하게 수렴한다.

**2.** (i) 수렴하지 않는다. 약하게 수렴하면 극한의 모든 좌표가 $1$이어야 하는데 그런 수열은 $X$의 원소가 아니다.

(ii) $0$으로 약하게 수렴한다. 노름은 모두 $1$이고, $k$를 정하면 $n \ge k$에서 $x_n(k) = \frac{k}{n}$가 $0$으로 수렴한다.

(iii) 수렴하지 않는다. 모든 좌표가 $0$으로 수렴하지만 노름 $n$이 유계가 아니다.

**3.** $y = \frac{1}{3}(x_1 + x_4 + x_{16})$이면
$$
\begin{aligned}
&y(1) = \frac{1}{3}\Bigl(1 + \frac{1}{4} + \frac{1}{16}\Bigr) \\
&\quad = \frac{7}{16}, \\
&y(k) \le \frac{1}{3}\Bigl(1 + \frac{1}{4}\Bigr) = \frac{5}{12} \\
&\qquad (2 \le k \le 4), \\
&y(k) \le \frac{1}{3} \quad (5 \le k \le 16)
\end{aligned}
$$
이고 $k > 16$이면 $y(k) = 0$이다. 따라서 $\lVert y \rVert_{\ell^\infty} = \frac{7}{16} \le \frac{1}{2}$이다.
:::

:::exercise[이진법의 자리를 읽는 수열]
$n$과 $k$가 자연수일 때 $n$을 이진법으로 적은 것의 아래에서 $k$째 자리의 수를 $x_n(k)$라 하자. 곧 $x_n(k) \in \{0, 1\}$이고 $n = \sum_{k} x_n(k)\,2^{k-1}$이다. $\ell^\infty(\mathbb{N})$을 $\ell^1(\mathbb{N})'$으로 본다.

1. $(x_n)$이 약\*수렴하지 않음을 보여라.
2. $n_j = 2^j$일 때와 $n_j = 2^j - 1$일 때 부분수열 $(x_{n_j})$의 약\*극한을 구하라.
3. $(x_n)$의 부분수열의 약\*극한이 되는 $\ell^\infty(\mathbb{N})$의 원소를 모두 구하라.
:::

:::solution
$\ell^\infty(\mathbb{N})$의 유계 수열 $(y_n)$이 $y$로 약\*수렴하는 것은 정확히 모든 $k$에서 $(y_n(k))$가 $y(k)$로 수렴할 때이다. $e_k$들의 생성 부분공간이 $\ell^1(\mathbb{N})$에서 조밀하므로 [[weak-and-weak-star-topology|약위상과 약\*위상]]의 (8)의 (i)을 쓰면 된다.

**1.** $x_n(1)$은 $n$이 홀수이면 $1$, 짝수이면 $0$이므로 수렴하지 않는다.

**2.** $k \le j$이면 $x_{2^j}(k) = 0$이므로 $(x_{2^j})$는 $0$으로 약\*수렴한다. $2^j - 1 = \sum_{k=1}^{j} 2^{k-1}$이므로 $k \le j$이면 $x_{2^j - 1}(k) = 1$이고, 두 번째 부분수열은 모든 항이 $1$인 수열로 약\*수렴한다.

**3.** 답은 모든 항이 $0$이거나 $1$인 수열 전체 $\{0, 1\}^{\mathbb{N}}$이다.

부분수열의 약\*극한의 $k$째 항은 $0$과 $1$만으로 된 수열의 극한이므로 $0$이거나 $1$이다. 거꾸로 $b \in \{0, 1\}^{\mathbb{N}}$이라 하고
$$
n_j = 2^j + \sum_{k=1}^{j} b(k)\,2^{k-1}
$$
로 두자. $2^j \le n_j < 2^{j+1}$이므로 $(n_j)$는 첨자열이고, $k \le j$이면 $x_{n_j}(k) = b(k)$이다. 따라서 $(x_{n_j})$는 $b$로 약\*수렴한다.
:::

:::exercise[서로 겹치지 않는 봉우리]
자연수 $n$마다 $f_n \in C([0, 1], \mathbb{K})$가 $\lVert f_n \rVert_\infty = 1$이고, $n \ne m$이면 모든 $t$에서 $f_n(t)\,f_m(t) = 0$이라 하자.

1. 모든 $x \in \mathrm{c}_{00}(\mathbb{N})$에서 $\bigl\lVert \sum_{n} x(n)\,f_n \bigr\rVert_\infty = \lVert x \rVert_{\ell^\infty}$임을 보여라.
2. $(f_n)$이 $0$으로 약하게 수렴하지만 노름으로는 수렴하지 않음을 보여라.
3. 모든 자연수 $k$에서 $g_k \in \operatorname{conv}\{f_n : n \ge k\}$이고 $\lVert g_k \rVert_\infty < \frac{1}{k}$인 $g_k$를 식으로 적어라.
4. 이런 $(f_n)$의 예를 하나 들어라.
:::

:::solution
**1.** $t \in [0, 1]$이면 $f_n(t) \ne 0$인 $n$은 많아야 하나이므로 $\bigl| \sum_n x(n)\,f_n(t) \bigr| \le \lVert x \rVert_{\ell^\infty}$이다. 한편 $n$을 정하면 연속함수 $|f_n|$은 어떤 $t_n$에서 최댓값 $1$을 이루고([[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5)의 (i)), 그 점에서 합의 절댓값은 $|x(n)|$이다. 따라서 노름은 모든 $|x(n)|$ 이상이다.

**2.** 1번과 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (ii)에 의해 모든 $n$에서 $Te_n = f_n$인 $T \in \mathscr{L}(\mathrm{c}_0(\mathbb{N}), C([0, 1], \mathbb{K}))$가 있다. $(e_n)$은 $\mathrm{c}_0(\mathbb{N})$에서 $0$으로 약하게 수렴하고([[schur-property-of-l1|슈어 성질]]의 (4)), $T$는 두 약위상에 대하여 연속이므로([[weak-and-weak-star-topology|약위상과 약\*위상]]의 (4)의 (i)) $(f_n)$은 $0$으로 약하게 수렴한다.

노름으로 수렴한다면 약한 극한과 같은 $0$으로 수렴해야 한다. 그러나 모든 $n$에서 $\lVert f_n \rVert_\infty = 1$이다.

**3.** $k + 1$개의 평균
$$
g_k = \frac{1}{k + 1} \sum_{n=k}^{2k} f_n
$$
을 쓴다. 1번에 의해 $\lVert g_k \rVert_\infty = \frac{1}{k + 1} < \frac{1}{k}$이다. [[mazur-theorem|마주르 정리]]의 (2)의 (ii)가 있다고 말하는 볼록 결합을 직접 적은 것이다.

**4.** $I_n = \bigl[\frac{1}{n + 1}, \frac{1}{n}\bigr]$이라 하고, $I_n$의 가운데 점에서 $1$, 양 끝점에서 $0$이며 그 사이에서 일차함수이고 $I_n$ 밖에서 $0$인 함수를 $f_n$이라 하자. 서로 다른 두 $I_n$은 많아야 끝점 하나를 함께 가지므로 조건이 성립한다.
:::

:::exercise[약한 수렴에 노름의 수렴을 더할 때]
$X$가 $\mathbb{K}$ 위의 정렬 가분이고 고르게 볼록한 노름공간이라 하자.

1. $X$의 수열 $(x_n)$이 $x$로 약하게 수렴하고 $(\lVert x_n \rVert_X)$이 $\lVert x \rVert_X$로 수렴하면, $(x_n)$이 노름으로 $x$에 수렴함을 보여라.
2. $\mathrm{c}_0(\mathbb{N})$에서는 1번이 성립하지 않음을 보여라.
:::

:::solution
**1.** $x = 0_X$이면 $\lVert x_n \rVert_X$가 $0$으로 수렴한다는 것이 곧 결론이다.

$x \ne 0_X$라 하자. 충분히 큰 $n$에서 $x_n \ne 0_X$이므로 앞의 유한 개의 항을 버리고 모든 $n$에서 그렇다고 해도 된다. $u_n = \lVert x_n \rVert_X^{-1}\,x_n$, $u = \lVert x \rVert_X^{-1}\,x$라 하자. 노름이 수렴하므로 모든 $\varphi \in X'$에서 $(\varphi(u_n))$은 $\varphi(u)$로 수렴한다.

$X$가 정렬 가분이므로 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (3)의 (i)에 의해 $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 $\varphi(u) = 1$인 $\varphi \in X'$이 있다.
$$
\Bigl\lVert \frac{u_n + u}{2} \Bigr\rVert_X \ge \Bigl| \frac{\varphi(u_n) + 1}{2} \Bigr|
$$
이고 오른쪽은 $1$로 수렴한다.

$0 < \varepsilon \le 2$인 실수 $\varepsilon$을 잡고 $\delta > 0$을 [[uniformly-convex-space|고르게 볼록한 공간]]의 정의가 $\varepsilon$에 주는 수라 하자. 충분히 큰 모든 $n$에서 가운데 점의 노름은 $1 - \delta$보다 크다. $u_n$과 $u$는 단위벡터이므로 그런 $n$에서 $\lVert u_n - u \rVert_X < \varepsilon$이다. 따라서 $(u_n)$은 노름으로 $u$에 수렴한다. $x_n = \lVert x_n \rVert_X\,u_n$이므로 $(x_n)$은 $\lVert x \rVert_X\,u = x$로 수렴한다.

**2.** $n \ge 2$에서 $x_n = e_1 + e_n$이라 하면 $(x_n)$은 $e_1$로 약하게 수렴하고([[schur-property-of-l1|슈어 성질]]의 (4)) 모든 노름이 $1 = \lVert e_1 \rVert_{\ell^\infty}$이다. 그러나 $\lVert x_n - e_1 \rVert_{\ell^\infty} = 1$이다.
:::

:::exercise[쌍대작용소를 약\*위상으로 알아보기]
$X$와 $Y$가 $\mathbb{K}$ 위의 노름공간이고 $Y$가 정렬 가분이며 $R : Y' \to X'$이 선형사상이라 하자.

1. $R$가 $\mathcal{T}_{w*}(Y')$과 $\mathcal{T}_{w*}(X')$에 대하여 연속인 것은 정확히 $R = S'$인 $S \in \mathscr{L}(X, Y)$가 있을 때임을 보여라. 이런 $S$는 하나뿐임도 보여라.
2. $\mathrm{c}_0(\mathbb{N})'$을 $\ell^1(\mathbb{N})$으로 보고 $Ry = \bigl(\sum_{n} y(n)\bigr)\,e_1$이라 하자. $R$는 $\mathscr{L}(\ell^1(\mathbb{N}))$의 원소이지만 어떤 $S \in \mathscr{L}(\mathrm{c}_0(\mathbb{N}))$의 쌍대작용소도 아님을 보여라.
3. 2번의 $R$에서 $e_1$의 계수를 $\sum_n a(n)\,y(n)$으로 바꾼다. 쌍대작용소가 되는 $a \in \ell^\infty(\mathbb{N})$을 모두 구하고 그때의 $S$를 적어라.
:::

:::solution
**1.** $R = S'$이면 $R$는 $\psi$를 $\psi \circ S$로 보내므로 [[weak-and-weak-star-topology|약위상과 약\*위상]]의 (4)의 (i)에 의해 연속이다.

거꾸로 $R$가 연속이라 하자. $x \in X$를 정하면 $\psi$를 $(R\psi)(x)$로 보내는 선형범함수는 $R$와 $J_X x$의 합성이므로 $\mathcal{T}_{w*}(Y')$에 대하여 연속이다. 같은 항목의 (3)의 (ii)에 의해 모든 $\psi \in Y'$에서
$$
(R\psi)(x) = \psi(y)
$$
인 $y \in Y$가 있다. $Y$가 정렬 가분이므로 $Y'$은 $Y$의 점을 가르고([[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (3)의 (iii)), 이런 $y$는 하나뿐이다. 그것을 $Sx$라 하자. $y$가 하나뿐이고 식의 양쪽이 $x$에 대하여 선형이므로 $S : X \to Y$는 선형이다.

모든 $\psi \in Y'$에서 $\psi \circ S = R\psi \in X'$이다. $Y$가 정렬 가분이므로 [[weakly-bounded-sets-are-bounded|범함수마다 유계인 집합]]의 (2)에 의해 $S \in \mathscr{L}(X, Y)$이고 $S' = R$이다. $S_1' = S_2'$이면 모든 $x$와 $\psi$에서 $\psi(S_1 x) = \psi(S_2 x)$이므로 $S_1 = S_2$이다.

**2.** $\lVert Ry \rVert_{\ell^1} \le \lVert y \rVert_{\ell^1}$이므로 $R$는 유계 작용소이다. $x \in \mathrm{c}_0(\mathbb{N})$에서 $(x(n))$이 $0$으로 수렴하므로 $(e_n)$은 $\ell^1(\mathbb{N})$에서 $0$으로 약\*수렴한다. 그러나 $Re_n = e_1$은 $0$으로 약\*수렴하지 않는다. 따라서 $R$는 약\*위상에 대하여 연속이 아니고 1번에 의해 쌍대작용소가 아니다.

**3.** 답은 $a \in \mathrm{c}_0(\mathbb{N})$이다. $R = S'$이면 $(e_n)$이 $0$으로 약\*수렴하므로 $Re_n = a(n)\,e_1$도 그렇고, $e_1 \in \mathrm{c}_0(\mathbb{N})$에서의 값 $a(n)$이 $0$으로 수렴한다. 거꾸로 $a \in \mathrm{c}_0(\mathbb{N})$이면 $Sx = x(1)\,a$로 두어 $S \in \mathscr{L}(\mathrm{c}_0(\mathbb{N}))$이고
$$
\begin{aligned}
&\sum_{n} (Sx)(n)\,y(n) \\
&\quad = x(1) \sum_{n} a(n)\,y(n) \\
&\quad = \sum_{n} x(n)\,(Ry)(n)
\end{aligned}
$$
이므로 $S' = R$이다.
:::

:::exercise[약\*닫힌집합에서 가장 가까운 점]
$X$가 $\mathbb{K}$ 위의 정렬 가분 노름공간이라 하자.

1. $C$가 $X'$의 공집합이 아닌 약\*닫힌집합이고 $\varphi \in X'$이면 $\lVert \varphi - \psi \rVert_{\mathrm{op}} = \operatorname{dist}(\varphi, C)$인 $\psi \in C$가 있음을 보여라.
2. $\mathrm{c}_0(\mathbb{N})'$을 $\ell^1(\mathbb{N})$으로 보고
   $$
   \begin{aligned}
   &H = \Bigl\{y \in \ell^1(\mathbb{N}) : \\
   &\qquad \sum_{n} \frac{n}{n + 1}\,y(n) = 0\Bigr\}
   \end{aligned}
   $$
   이라 하자. $H$는 노름으로 닫힌집합이지만 $e_1$에서 가장 가까운 $H$의 점이 없음을 보여라. 따라서 $H$는 약\*닫힌집합이 아니다.
:::

:::solution
**1.** $d = \operatorname{dist}(\varphi, C)$라 하고 자연수 $n$마다
$$
\begin{aligned}
&K_n = \{\psi \in C : \\
&\qquad \lVert \varphi - \psi \rVert_{\mathrm{op}} \le d + \tfrac{1}{n}\}
\end{aligned}
$$
이라 하자. 거리의 뜻에서 $K_n \ne \emptyset$이고 $K_{n+1} \subseteq K_n$이다. 원점을 중심으로 한 닫힌 공은 약\*닫힌집합이고([[weak-and-weak-star-topology|약위상과 약\*위상]]의 (7)의 (i)) 평행이동은 약\*위상의 위상동형사상이므로([[locally-convex-topology|반노름이 정하는 위상]]의 (1)의 (ii)) $K_n$은 약\*닫힌집합이다. 또 $K_1$은 유계이므로 [[banach-alaoglu-theorem|바나흐–알라오글루 정리]]의 (3)의 (i)에 의해 약\*콤팩트이다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (2)에 의해 모든 $K_n$에 드는 $\psi$가 있다. $\psi \in C$이고 모든 $n$에서 $\lVert \varphi - \psi \rVert_{\mathrm{op}} \le d + \frac{1}{n}$이므로 $\lVert \varphi - \psi \rVert_{\mathrm{op}} = d$이다.

**2.** $f(y) = \sum_n \frac{n}{n + 1}\,y(n)$은 노름이 $1$인 $\ell^1(\mathbb{N})$ 위의 유계 범함수이므로 그 핵 $H$는 노름으로 닫힌집합이다. $y \in H$이고 $z = e_1 - y$라 하면 $f(z) = f(e_1) = \frac{1}{2}$이므로 $z \ne 0$이고
$$
\begin{aligned}
\frac{1}{2} = |f(z)| &\le \sum_{n} \frac{n}{n + 1}\,|z(n)| \\
&< \sum_{n} |z(n)| = \lVert e_1 - y \rVert_{\ell^1}
\end{aligned}
$$
이다. 한편 $z_n = \frac{n + 1}{2n}\,e_n$은 $f(z_n) = \frac{1}{2}$이므로 $e_1 - z_n \in H$이고, $\lVert z_n \rVert_{\ell^1} = \frac{n + 1}{2n}$은 $\frac{1}{2}$로 수렴한다. 따라서 $\operatorname{dist}(e_1, H) = \frac{1}{2}$이고 이 거리를 이루는 $H$의 점은 없다.

$\mathrm{c}_0(\mathbb{N})$은 가분이므로 $H$가 약\*닫힌집합이면 1번과 어긋난다. 실제로 $e_1 - z_n \in H$는 $e_1$로 약\*수렴하지만 $e_1$은 $H$의 원소가 아니다.
:::

:::exercise[반사적인 공간에서 절대합가능한 수열의 공간으로]
$X$가 $\mathbb{K}$ 위의 반사적인 노름공간이고 $X$와 $X'$이 모두 가분이라 하자.

1. $T \in \mathscr{L}(X, \ell^1(\mathbb{N}))$은 모두 콤팩트 작용소임을 보여라. 수열을 고르는 규칙을 밝혀라.
2. $\mathscr{L}(\ell^2(\mathbb{N}), \ell^1(\mathbb{N}))$에 전사인 원소가 없음을 보여라.
3. 거꾸로 $\ell^1(\mathbb{N})$에서 $\ell^2(\mathbb{N})$으로 가는 포함사상은 유계 작용소이지만 콤팩트 작용소가 아님을 보여라.
:::

:::solution
**1.** $B = \{x \in X : \lVert x \rVert_X \le 1\}$이라 하자. 열린 단위 공 $B(0_X, 1)$은 가분이고([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (4)) $B$에서 조밀하므로, $B$에서 조밀한 수열 $(d_k)$가 있고 하나를 정한다.

[[compact-operator|콤팩트 작용소]]의 (1)에 의해 $T(B)$가 완전유계임을 보이면 된다. 아니라고 하자. 그러면 실수 $\varepsilon > 0$이 있어, $T(B)$의 어떤 유한 부분집합 $G$를 잡아도 $G$의 점을 중심으로 하고 반지름이 $\varepsilon$인 열린 공들이 $T(B)$를 덮지 못한다([[totally-bounded|완전유계]]의 (3)).

$k_1 = 1$이라 하고, $k_1, \dots, k_n$이 정해졌을 때 모든 $i \le n$에서
$$
\lVert Td_k - Td_{k_i} \rVert_{\ell^1} \ge \frac{\varepsilon}{2}
$$
인 가장 작은 $k$를 $k_{n+1}$이라 한다. 그런 $k$가 없으면 모든 $Td_k$가 $Td_{k_1}, \dots, Td_{k_n}$ 가운데 하나와 거리가 $\frac{\varepsilon}{2}$보다 작다. $T$가 연속이고 $(d_k)$가 $B$에서 조밀하므로 $T(B)$의 모든 점이 이 $n$개의 점 가운데 하나와 거리가 $\varepsilon$보다 작게 되어 $\varepsilon$을 고른 것과 어긋난다. 따라서 수열 $(k_n)$이 정해지고, $n \ne m$이면 $\lVert Td_{k_n} - Td_{k_m} \rVert_{\ell^1} \ge \frac{\varepsilon}{2}$이다.

$(d_{k_n})$은 유계이고 $X$는 반사적이며 $X'$은 가분이므로 [[metrizability-of-the-dual-ball|쌍대 단위 공의 거리와 부분수열]]의 (4)에 의해 어떤 $x$로 약하게 수렴하는 부분수열 $(z_j)$가 있다. [[weak-and-weak-star-topology|약위상과 약\*위상]]의 (4)의 (i)에 의해 $(Tz_j)$는 $Tx$로 약하게 수렴하고, [[schur-property-of-l1|슈어 성질]]의 (1)에 의해 노름으로 수렴한다. 그러면 충분히 큰 서로 다른 $i$, $j$에서 $\lVert Tz_i - Tz_j \rVert_{\ell^1} < \frac{\varepsilon}{2}$이어야 하므로 모순이다.

**2.** $\ell^2(\mathbb{N})$은 반사적이고([[reflexivity-examples|반사적인 공간과 그렇지 않은 공간]]의 (1)) 그 쌍대공간은 $\ell^2(\mathbb{N})$과 노름을 보존하며 동형이므로([[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (3)) 둘 다 가분이다. 따라서 $T \in \mathscr{L}(\ell^2(\mathbb{N}), \ell^1(\mathbb{N}))$은 1번에 의해 콤팩트 작용소이다.

$T$가 전사라 하자. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (3)에 의해 $T$는 열린 사상이므로 어떤 실수 $r > 0$에서 반지름이 $r$이고 중심이 $0$인 $\ell^1(\mathbb{N})$의 닫힌 공이 $T(B)$에 포함된다. $T(B)$가 완전유계이므로 이 닫힌 공도 완전유계이고, [[compact-unit-ball-and-finite-dimension|단위 공과 차원에 관한 정리]]의 (3)에 의해 $\ell^1(\mathbb{N})$은 유한차원이어야 한다. 모순이다.

**3.** $\lVert y \rVert_{\ell^1} \le 1$이면 모든 $|y(n)| \le 1$이므로 $\sum_n |y(n)|^2 \le \sum_n |y(n)| \le 1$이다. 따라서 포함사상은 노름이 $1$ 이하인 유계 작용소이다. $(e_n)$은 $\ell^1(\mathbb{N})$의 닫힌 단위 공의 수열이고, $n \ne m$이면 $\lVert e_n - e_m \rVert_{\ell^2} = \sqrt{2}$이다. $\ell^2(\mathbb{N})$에서 반지름이 $\frac{1}{2}$인 열린 공 하나에는 $e_n$이 많아야 하나 들어가므로 이런 공 유한 개로 $\{e_n : n \in \mathbb{N}\}$을 덮을 수 없다. 포함사상은 콤팩트 작용소가 아니다.
:::
