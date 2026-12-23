---
title: 콤팩트 자기수반작용소의 고윳값
title_en: Eigenvalue of a Compact Self-Adjoint Operator
aliases: [콤팩트 자기수반작용소의 고윳값의 존재, 노름을 이루는 고유벡터, 거듭제곱의 극한으로 얻는 고유공간, eigenvalue of a compact self-adjoint operator, power iteration]
kind: theorem
field: functional-analysis
msc: ["47B07", "47B15", "47A10", "47A75"]
level: undergrad
summary: 영사상이 아닌 콤팩트 자기수반작용소에서는 작용소 노름이나 그 부호를 바꾼 수가 고윳값임을 증명한다. 노름으로 나눈 작용소의 짝수 거듭제곱이 작용소 노름으로 직교사영에 수렴하고 그 상이 바로 두 고유공간의 합이라는 것을 보인다. 이차식의 상한과 하한이 고윳값이 되는 조건도 얻는다.
requires: [compact-operator, fredholm-alternative, self-adjoint-operator, spectrum-of-a-self-adjoint-operator, spectrum-of-an-operator, normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, eigenvalue-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, invariant-subspace-over-a-field, upper-bound-and-supremum, maximum-of-finite-set, monotone-convergence-theorem, cauchy-sequence-in-metric-space, complete-metric-space, operators-on-sequence-spaces, finitely-supported-and-null-functions, symmetric-matrix-has-eigenvalue]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.2.3 Self-adjoint compact operators, Theorem 4.6 과 증명 (pp.99–100); 4.2.2 의 Corollary 4.2 (p.98); 3.9.3 The spectrum of a bounded, self-adjoint operator, Theorem 3.22 (pp.89–90); 4.4.3 The Volterra operator, Theorem 4.10 의 (ii) (p.109); 7.9.2 Compact self-adjoint operators and their inverses, (v) (p.231)"
    checked: original
    note: "Theorem 4.6 은 가분 무한차원 힐베르트 공간의 스펙트럼 정리이고, 증명의 끝에서 핵이 {0} 인 콤팩트 자기수반작용소에 0 이 아닌 고윳값이 있다는 것을 쓴다. 그 자리에 근거를 따로 적지 않는다. Theorem 3.22(스펙트럼이 이차식의 하한과 상한을 품는다)와 Corollary 4.2 를 이으면 얻을 수 있고, 이 항목의 (4)가 그 길이다. (1)도 그 길로 얻을 수 있다. (1)과 (2)의 증명, 곧 S = ‖T‖⁻²T² 의 거듭제곱이 점마다 수렴한다는 것과 단위 공의 상이 완전유계라는 것으로 작용소 노름의 수렴을 얻는 논법은 출처의 길과 다르다. (1)과 (2)는 가분을 가정하지 않는다. Theorem 4.10 의 (ii)는 0 부터 x 까지의 적분을 취하는 콤팩트 작용소에 고윳값이 없다는 것이고, 반례 '고윳값이 없는 콤팩트 작용소'는 같은 성질을 갖는 수열공간의 작용소이다. 7.9.2 의 (v)는 역이 콤팩트인 양의 작용소의 고윳값을 레일리 몫의 최솟값으로 차례로 구한다. 이차식의 끝값이 고윳값이라는 점이 (4)와 같다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.2 Compact symmetric operators, Theorem 5.5 와 증명 (p.150), Problem 5.10 (p.152)"
    checked: original
    note: "Theorem 5.5 는 콤팩트 대칭 작용소 A 에 |α₀| = ‖A‖ 인 고윳값 α₀ 이 있다는 정리로, (1)의 첫 문장과 같다. 출처는 완비를 가정하지 않은 내적공간에서 진술한다. 증명은 ⟨u_n, A²u_n⟩ 이 ‖A‖² 으로 가는 단위벡터의 수열을 잡고 부분수열로 넘어가 A² 의 고유벡터를 얻은 다음 A² − ‖A‖² 을 두 일차 인수로 나눈다. 이 항목은 수열을 잡지 않고 T² 의 거듭제곱의 극한으로 T² 의 고유벡터를 얻는다. 두 인수로 나누는 끝 단계는 (2)에서 x 를 두 성분으로 쓰는 것과 같은 계산이다. Problem 5.10 은 고윳값의 절댓값이 작용소 노름 이하라는 것을 보이라는 문제이다."
  - ref: mathlib4-functional-analysis
    loc: "IsSelfAdjoint.hasEigenvector_of_isMaxOn, hasEigenvector_of_isMinOn, LinearMap.IsSymmetric.hasEigenvalue_iSup_of_finiteDimensional, Analysis/InnerProductSpace/Rayleigh.lean:278–292, 297–311, 327–342"
    checked: original
    note: "앞의 두 정리는 콤팩트를 가정하지 않는다. 자기수반작용소의 이차식이 구면 위의 한 점에서 최대(최소)이면 그 점이 고유벡터이고 고윳값이 레일리 몫의 상한(하한)이라는 것이다. 셋째 정리는 영공간이 아닌 유한차원 공간에서 레일리 몫의 상한이 고윳값이라는 것으로, 구면이 콤팩트이므로 최대가 이루어진다는 데서 앞의 정리로 얻는다. (4)는 콤팩트 작용소에서 상한이 양수이면 고윳값이라는 꼴이고, 최대가 이루어지는 점을 먼저 찾지 않고 스펙트럼을 거친다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 자기수반은 [[self-adjoint-operator|자기수반작용소]], $\mathscr{L}(H)$와 거듭제곱 $T^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다. 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $\operatorname{Ker}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$와 항등함수 $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 직교사영 $\operatorname{proj}_M$과 직교 여공간 $E^\perp$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. 상한과 하한은 [[upper-bound-and-supremum|상계와 상한]]의 것이다. $\mathbb{K} = \mathbb{C}$일 때 실수인 복소수를 부등식이나 상한에 쓰면 그 실수를 가리킨다. $T \in \mathscr{L}(H)$는 콤팩트 작용소이고 자기수반이며, $c = \lVert T \rVert_{\mathrm{op}}$로 둔다.

1. (고윳값의 존재) $T \ne o$이면 $c$와 $-c$ 가운데 적어도 하나는 $T$의 고윳값이다. 따라서 $\lVert u \rVert = 1$이고 $Tu = cu$이거나 $Tu = -cu$인 $u \in H$가 있고, 이 $u$에서 $\lVert Tu \rVert = |\langle Tu, u \rangle| = c$이다. 특히 $T$에 $0$이 아닌 고윳값이 없으면 $T = o$이다.
2. (거듭제곱의 극한) $T \ne o$이고
   $$
   M = \{x \in H : T^2x = c^2x\}
   $$
   이라 하자. $M$은 $\{0_H\}$이 아닌 유한차원 부분공간이고, $n$번째 항이 $c^{-2n}\,T^{2n}$인 수열은 $\mathscr{L}(H)$에서 $\operatorname{proj}_M$으로 수렴한다. 모든 $x \in M$은 $Tx_{+} = cx_{+}$, $Tx_{-} = -cx_{-}$인 $x_{+}$, $x_{-}$의 합 $x = x_{+} + x_{-}$로 꼭 한 가지 방법으로 쓰이고, $\langle x_{+}, x_{-} \rangle = 0$이다.
3. (불변 부분공간) $E$가 $H$의 닫힌 [[invariant-subspace-over-a-field|T-불변 부분공간]]이면, $E$와 $E^\perp$는 $T$-불변이고 $T|_E \in \mathscr{L}(E)$와 $T|_{E^\perp} \in \mathscr{L}(E^\perp)$는 콤팩트 작용소이고 자기수반이다. 모든 $x \in E$에서 $Tx = 0_H$인 것이 아니면, $E$ 안에 $T$의 $0$이 아닌 고윳값에 속하는 고유벡터가 있다.
4. (이차식의 상한과 하한) $H \ne \{0_H\}$이고
   $$
   \begin{aligned}
   s &= \sup\{\langle Tx, x \rangle : \lVert x \rVert = 1\}, \\
   t &= \inf\{\langle Tx, x \rangle : \lVert x \rVert = 1\}
   \end{aligned}
   $$
   라 하자. $s > 0$이면 $s$는 $T$의 가장 큰 고윳값이고, $t < 0$이면 $t$는 $T$의 가장 작은 고윳값이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. Compact operators are as in the entry on compact operators, self-adjointness is as in the entry on self-adjoint operators, $\mathscr{L}(H)$ and the powers $T^k$ are as in the entry on the space of bounded operators, and $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm. Eigenvalues and eigenvectors are as in the entry on eigenvalues over a field, $\operatorname{Ker}$ is as in the entry on linear maps over a field, the zero map $o$ and the identity function $i_H$ are as in the entry on matrices and linear maps over a field, and the orthogonal projection $\operatorname{proj}_M$ and the orthogonal complement $E^\perp$ are as in the entry on orthogonal decomposition of a Hilbert space. Suprema and infima are as in the entry on upper bounds and suprema. When $\mathbb{K} = \mathbb{C}$, a complex number that is real, used in an inequality or a supremum, denotes that real number. $T \in \mathscr{L}(H)$ is a compact operator and self-adjoint, and we put $c = \lVert T \rVert_{\mathrm{op}}$.

1. (Existence of an eigenvalue) If $T \ne o$, then at least one of $c$ and $-c$ is an eigenvalue of $T$. Hence there is $u \in H$ with $\lVert u \rVert = 1$ and $Tu = cu$ or $Tu = -cu$, and for this $u$ we have $\lVert Tu \rVert = |\langle Tu, u \rangle| = c$. In particular, if $T$ has no nonzero eigenvalue, then $T = o$.
2. (Limit of powers) Let $T \ne o$ and
   $$
   M = \{x \in H : T^2x = c^2x\}.
   $$
   $M$ is a finite-dimensional subspace different from $\{0_H\}$, and the sequence whose $n$th term is $c^{-2n}\,T^{2n}$ converges to $\operatorname{proj}_M$ in $\mathscr{L}(H)$. Every $x \in M$ is written in exactly one way as a sum $x = x_{+} + x_{-}$ of $x_{+}$, $x_{-}$ with $Tx_{+} = cx_{+}$, $Tx_{-} = -cx_{-}$, and $\langle x_{+}, x_{-} \rangle = 0$.
3. (Invariant subspaces) If $E$ is a closed $T$-invariant subspace of $H$, then $E$ and $E^\perp$ are $T$-invariant, and $T|_E \in \mathscr{L}(E)$ and $T|_{E^\perp} \in \mathscr{L}(E^\perp)$ are compact operators and self-adjoint. Unless $Tx = 0_H$ for every $x \in E$, there is in $E$ an eigenvector of $T$ belonging to a nonzero eigenvalue.
4. (Supremum and infimum of the quadratic form) Let $H \ne \{0_H\}$ and
   $$
   \begin{aligned}
   s &= \sup\{\langle Tx, x \rangle : \lVert x \rVert = 1\}, \\
   t &= \inf\{\langle Tx, x \rangle : \lVert x \rVert = 1\}.
   \end{aligned}
   $$
   If $s > 0$, then $s$ is the largest eigenvalue of $T$, and if $t < 0$, then $t$ is the smallest eigenvalue of $T$.
:::

## 직관

대칭행렬 $A$를 벡터에 거듭 곱하면 고윳값의 절댓값이 가장 큰 방향이 점점 두드러집니다. 가장 큰 절댓값으로 매번 나누어 주면 나머지 방향은 $0$으로 줄고 그 방향만 남습니다. 고윳값 $c$와 $-c$가 함께 있으면 부호가 번갈아 나오므로, 두 번씩 곱해 부호를 없앱니다.

이 증명은 그 과정을 고윳값이 있다는 것을 모른 채로 합니다. $S = c^{-2}T^2$을 거듭하면 벡터마다 극한이 있습니다. 여기까지는 자기수반이면 됩니다. 문제는 그 극한이 모두 $0_H$일 수 있다는 것입니다. 노름을 거의 이루는 벡터들이 서로 다른 방향으로 끝없이 달아나면 그런 일이 생깁니다. 콤팩트라는 조건은 이것을 막습니다. $S$가 내는 값은 유한 개의 값으로 어림되므로 벡터마다의 수렴이 단위 공에서 한꺼번에 일어나고, $S^n$의 노름이 늘 $1$이므로 극한도 $0$이 아닙니다.

(1)만 필요하면 더 짧은 길도 있습니다. 자기수반작용소에서는 $c$나 $-c$가 스펙트럼에 들고, [[fredholm-alternative|프레드홀름 양자택일]]에 의해 콤팩트 작용소의 $0$이 아닌 스펙트럼의 원소는 고윳값입니다. (4)의 증명은 이 길을 씁니다. 거듭제곱의 길은 고유공간으로의 직교사영까지 극한으로 보여 줍니다.

유한차원에서는 모든 선형사상이 콤팩트 작용소이므로 (1)은 $\mathbb{K} = \mathbb{R}$일 때 [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 다른 증명이 됩니다.

## 증명

:::idea
$S = c^{-2}T^2$이라 하자. 모든 $x$에서 $\langle S^n x, x \rangle$는 $0$ 이상이고 감소하므로 수렴하고, 이것으로 $(S^n x)$가 코시 수열임을 얻는다. 극한 $Px$는 직교사영이다. $S$가 콤팩트이므로 $S^{n+1}$은 작용소 노름으로 $P$에 수렴한다. $\lVert S^{n+1} \rVert_{\mathrm{op}} = 1$이므로 $P \ne o$이다.
:::

:::hint
$\lVert S^n x - S^m x \rVert^2$을 $\langle S^{2n}x, x \rangle$, $\langle S^{n+m}x, x \rangle$, $\langle S^{2m}x, x \rangle$로 써 보라.
:::

:::hint
$\lVert x \rVert \le 1$일 때 $Sx$를 유한 개의 $Sg$ 가운데 하나로 어림하면, 유한 개의 $Sg$에서의 수렴만 쓰면 된다. $S^n$과 $P$의 노름은 $1$ 이하이다.
:::

:::hint
$T^2y = c^2y$이면 $\frac{1}{2}(y + c^{-1}Ty)$와 $\frac{1}{2}(y - c^{-1}Ty)$에 $T$를 적용해 보라.
:::

:::proof
**(2).** $T \ne o$이므로 $c > 0$이다. $S = c^{-2}T^2$으로 두면 자기수반작용소의 (3)에 의해 $S$와 $S^n = c^{-2n}T^{2n}$은 자기수반이다. $n \ge 1$이면 그 (5)에 의해
$$
\lVert S^n \rVert_{\mathrm{op}} = c^{-2n}\, \lVert T^{2n} \rVert_{\mathrm{op}} = 1
$$
이다. 콤팩트 작용소의 (3)에 의해 $S$는 콤팩트이다.

*벡터마다의 수렴.* $x \in H$를 고정하고 $n \ge 0$에서 $a_n = \langle S^n x, x \rangle$라 하자. $T^n$이 자기수반이므로 $a_n = c^{-2n}\, \lVert T^n x \rVert^2 \ge 0$이다. $\lVert T^{n+1}x \rVert \le c\, \lVert T^n x \rVert$이므로 $a_{n+1} \le a_n$이다. [[monotone-convergence-theorem|단조수렴정리]]의 (2)에 의해 $(a_n)$은 어떤 실수 $a$로 수렴한다. $S^n$과 $S^m$이 자기수반이고 서로 교환하므로
$$
\begin{aligned}
&\lVert S^n x - S^m x \rVert^2 \\
&\quad = a_{2n} - 2a_{n+m} + a_{2m}
\end{aligned}
$$
이다. $\varepsilon > 0$에 대하여 $k \ge N$이면 $|a_k - a| < \varepsilon$인 자연수 $N$을 잡으면, $n, m \ge N$일 때 오른쪽은 $(a_{2n} - a) - 2(a_{n+m} - a) + (a_{2m} - a)$이므로 $4\varepsilon$보다 작다. 따라서 $(S^n x)$는 [[cauchy-sequence-in-metric-space|코시 수열]]이다. 힐베르트 공간의 (1)에 의해 $H$는 [[complete-metric-space|완비]]이므로 이 수열은 수렴한다. 극한을 $Px$라 하자.

*$P$는 직교사영이다.* 노름공간의 (3)의 (ii)에 의해 $P : H \to H$는 선형사상이고, $\lVert S^n x \rVert \le \lVert x \rVert$이므로 $\lVert Px \rVert \le \lVert x \rVert$이다. $\langle S^n x, y \rangle = \langle x, S^n y \rangle$에서 극한을 취하면 힐베르트 공간의 (5)에 의해 $\langle Px, y \rangle = \langle x, Py \rangle$이다. $S$는 연속이므로 $S(Px)$는 $(S^{n+1}x)$의 극한이고 $SPx = Px$이다. $(S^n Sx)$의 극한도 $Px$이므로 $PSx = Px$이다. $S^n Px = Px$이므로 극한을 취하면 $P(Px) = Px$이다. 직교분해의 (6)에 의해 $P$는 $P$의 상으로의 직교사영이다. $y = Px$이면 $Sy = y$이고, 거꾸로 $Sy = y$이면 $S^n y = y$이므로 $Py = y$이다. 따라서 $P$의 상은 $\{y : Sy = y\} = M$이고 $P = \operatorname{proj}_M$이다.

*작용소 노름으로 수렴한다.* $\varepsilon > 0$이라 하자. $S$가 콤팩트이므로 콤팩트 작용소의 (1)의 (c)에 의해 $C(0_H, 1)$의 유한 부분집합 $G$가 있어, $\lVert x \rVert \le 1$인 모든 $x$에 대하여 $\lVert Sx - Sg \rVert < \varepsilon$인 $g \in G$가 있다. $g \in G$마다 $(S^n Sg)$는 $PSg$로 수렴하므로, $n \ge N_g$이면 $\lVert S^n Sg - PSg \rVert < \varepsilon$인 가장 작은 자연수 $N_g$가 있다. $G$는 공집합이 아닌 유한집합이므로 $N_g$ 가운데 가장 큰 것 $N$이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $n \ge N$이고 $\lVert x \rVert \le 1$이면, 위와 같은 $g$를 써서
$$
\begin{aligned}
&\lVert S^{n+1}x - Px \rVert \\
&\quad = \lVert S^n Sx - PSx \rVert \\
&\quad \le \lVert S^n(Sx - Sg) \rVert \\
&\qquad + \lVert S^n Sg - PSg \rVert \\
&\qquad + \lVert P(Sg - Sx) \rVert \\
&\quad < 3\varepsilon
\end{aligned}
$$
이다. 따라서 $n \ge N$이면 $\lVert S^{n+1} - P \rVert_{\mathrm{op}} \le 3\varepsilon$이다. 곧 $(S^n)$은 $\mathscr{L}(H)$에서 $P$로 수렴한다.

*$M$의 모습.* 노름공간의 (3)의 (ii)에 의해 $\lVert P \rVert_{\mathrm{op}}$는 $\lVert S^n \rVert_{\mathrm{op}} = 1$의 극한이므로 $1$이다. 따라서 $P \ne o$이고 $M \ne \{0_H\}$이다. $M = \operatorname{Ker}(c^2 i_H - T^2)$이고 $T^2$은 콤팩트이며 $c^2 \ne 0$이므로, 콤팩트 작용소의 (8)에 의해 $M$은 유한차원이다. $x \in M$이면
$$
\begin{aligned}
x_{+} &= \tfrac{1}{2}(x + c^{-1}Tx), \\
x_{-} &= \tfrac{1}{2}(x - c^{-1}Tx)
\end{aligned}
$$
로 둔다. $x = x_{+} + x_{-}$이고, $T^2x = c^2x$이므로 $Tx_{+} = \frac{1}{2}(Tx + cx) = cx_{+}$, $Tx_{-} = \frac{1}{2}(Tx - cx) = -cx_{-}$이다. $c \ne -c$이므로 자기수반작용소의 (7)의 (ii)에 의해 $\langle x_{+}, x_{-} \rangle = 0$이다. 또 그런 꼴로 쓰면 $Tx = cx_{+} - cx_{-}$이어서 $x_{+}$와 $x_{-}$는 위의 식으로 정해진다.

**(1).** (2)에 의해 $0_H$가 아닌 $x \in M$이 있고, $x_{+}$와 $x_{-}$ 가운데 적어도 하나는 $0_H$가 아니다. 그것이 $c$나 $-c$에 속하는 고유벡터이다. 노름으로 나누어 단위벡터 $u$를 얻으면 $\langle Tu, u \rangle$는 $c$나 $-c$이고 $\lVert Tu \rVert = c$이다. $c > 0$이므로 이것은 $0$이 아닌 고윳값이다.

**(3).** 자기수반작용소의 (7)의 (iii)에 의해 $E^\perp$는 $T$-불변이고, $E$와 $E^\perp$는 닫혀 있으므로 힐베르트 공간이며 두 제한은 자기수반이다. 콤팩트 작용소의 (4)에 의해 두 제한은 콤팩트이다. $T|_E \ne o$이면 (1)을 $T|_E$에 써서 $0$이 아닌 고윳값과 그에 속하는 고유벡터 $u \in E$를 얻고, $Tu = T|_E u$이므로 $u$는 $T$의 고유벡터이다.

**(4).** $s$는 [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (3)에 의해 $\operatorname{Sp}(T)$의 원소이다. $s > 0$이면 $0$이 아니므로 프레드홀름 양자택일의 (3)에 의해 $s$는 고윳값이다. 고윳값은 모두 $\operatorname{Sp}(T)$에 들고, 자기수반작용소의 스펙트럼의 (2)에 의해 $s$ 이하이다. $-T$도 콤팩트이고 자기수반이며 그 이차식의 상한은 $-t$이므로, $t < 0$인 경우는 $-T$에 앞의 결과를 쓴 것이다.
:::

## 예시와 반례

:::example[거듭제곱으로 본 대칭행렬]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_1 + 2x_2,\ 2x_1 + x_2)$라 합시다. 고윳값은 $3$과 $-1$이고 $c = 3$입니다. $S = \frac{1}{9}T^2$의 고윳값은 $1$과 $\frac{1}{9}$입니다. $M$은 $(1, 1)$의 스칼라배 전체이고 $\operatorname{proj}_M(x_1, x_2) = \frac{1}{2}(x_1 + x_2,\ x_1 + x_2)$입니다. $S^n - \operatorname{proj}_M$은 $(1, -1)$ 방향만 $9^{-n}$배 하므로 노름이 $9^{-n}$이고 $0$으로 갑니다.
:::

:::example[두 부호의 고윳값이 함께 있는 경우]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_2, x_1)$이면 $c = 1$이고 $T^2 = i$입니다. $M = \mathbb{R}^2$이고 고윳값은 $1$과 $-1$입니다. $x = (1, 0)$이면 $x_{+} = (\frac{1}{2}, \frac{1}{2})$, $x_{-} = (\frac{1}{2}, -\frac{1}{2})$입니다. $T^n$은 $T$와 $i$를 번갈아 오가므로 수렴하지 않습니다. (2)에서 짝수 거듭제곱만 쓰는 까닭입니다.
:::

:::counterexample[노름이 이루어지지 않는 자기수반작용소]
$\ell^2(\mathbb{N})$에서 $a(n) = 1 - \frac{1}{n}$이고 $T = \mathsf{M}_a$라 합시다. $a$의 값이 실수이므로 $T$는 자기수반이고 $\lVert T \rVert_{\mathrm{op}} = 1$입니다. [[operators-on-sequence-spaces|곱셈 작용소]]의 고윳값은 $a$의 값이므로 $1$도 $-1$도 고윳값이 아닙니다. $a$는 [[finitely-supported-and-null-functions|0 으로 가는 함수]]가 아니므로 $T$는 콤팩트 작용소가 아닙니다. 이때 모든 $x$에서 $T^{2n}x$는 $0$으로 수렴하지만 $\lVert T^{2n} \rVert_{\mathrm{op}} = 1$입니다.
:::

:::counterexample[고윳값이 없는 콤팩트 작용소]
$\ell^2(\mathbb{N})$에서 $(Tx)(1) = 0$, $(Tx)(n + 1) = \frac{1}{n}x(n)$으로 정합시다. $a(n) = \frac{1}{n}$이면 $T = \mathsf{S}_{+}\mathsf{M}_a$이므로 $T$는 콤팩트 작용소입니다. $Tx = \lambda x$라 합시다. $\lambda = 0$이면 모든 $n$에서 $\frac{1}{n}x(n) = 0$이므로 $x = 0$입니다. $\lambda \ne 0$이면 $\lambda x(1) = 0$에서 $x(1) = 0$이고, $\lambda x(n + 1) = \frac{1}{n}x(n)$에서 차례로 모든 값이 $0$입니다. 그래서 $T$에는 고윳값이 없습니다. $T$는 자기수반이 아닙니다.
:::

## 확인 질문

:::check[$T = o$이면 (1)과 (4)는 무엇을 말하는가?]
(1)은 $T \ne o$일 때의 말입니다. $T = o$이고 $H \ne \{0_H\}$이면 $c = 0$이 고윳값이지만, $H = \{0_H\}$이면 $c = 0$도 고윳값이 아닙니다. (4)에서는 $s = t = 0$이므로 두 가정이 모두 성립하지 않습니다.
:::

:::check[(4)에서 $s = 0$이면 $s$가 고윳값이 아닐 수도 있는가?]
그럴 수 있습니다. $\ell^2(\mathbb{N})$에서 $a(n) = -\frac{1}{n}$이고 $T = \mathsf{M}_a$이면 $T$는 콤팩트이고 자기수반입니다. $\langle Te_n, e_n \rangle = -\frac{1}{n}$이고 이차식의 값은 모두 $0$ 이하이므로 $s = 0$입니다. $a$의 값에 $0$이 없으므로 $0$은 고윳값이 아닙니다. $t = -1$은 고윳값입니다.
:::

:::check[$T$가 콤팩트이고 자기수반이면 $T$의 고윳값 가운데 절댓값이 $\lVert T \rVert_{\mathrm{op}}$보다 큰 것이 있을 수 있는가?]
없습니다. $Tu = \lambda u$이고 $\lVert u \rVert = 1$이면 $|\lambda| = \lVert Tu \rVert \le \lVert T \rVert_{\mathrm{op}}$입니다. 그래서 $H \ne \{0_H\}$이면 (1)에 의해 $\lVert T \rVert_{\mathrm{op}}$는 고윳값의 절댓값 가운데 가장 큰 것입니다. $T = o$일 때도 $0$이 고윳값이므로 맞습니다.
:::
