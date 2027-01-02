---
title: 외딴 고윳값의 섭동
title_en: Perturbation of an Isolated Eigenvalue
aliases: [시각에 따르지 않는 섭동론, 레일리–슈뢰딩거 섭동, 이차 섭동, 겹친 고윳값의 섭동, 줄인 분해 작용소, time-independent perturbation theory, Rayleigh-Schroedinger perturbation, second-order perturbation, degenerate perturbation theory]
kind: theorem
field: functional-analysis
msc: ["47A55", "47A75", "81Q15"]
level: grad
summary: 스펙트럼의 나머지와 떨어진 유한 중복도의 고윳값은 유계인 작용소를 조금 더해도 그 가까이에 같은 개수의 고윳값으로 남는다. 일차와 이차 보정을 식으로 주고, 나머지의 크기를 떨어진 거리로 어림한다. 고윳값이 겹쳐 있으면 고유공간에서 먼저 대각화한다.
requires: [unbounded-self-adjoint-operators, kato-rellich-theorem, hilbert-space, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, orthonormal-basis-of-a-hilbert-space, banach-fixed-point-theorem, weyl-inequalities-for-eigenvalues, square-root-and-polar-decomposition, self-adjoint-operator]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§2, pp. 9–13 (식 (2.7)–(2.10)은 p. 12); §3 의 예 3.1, pp. 17–18"
    checked: original
    note: "출처는 줄인 분해 작용소와 이차 보정의 식을 적고, 고윳값이 g 의 정칙함수라는 가토와 렐리히의 결과를 설명한다. 이 항목은 정칙성을 다루지 않고 이차까지의 전개와 명시된 나머지만 다룬다. 출처는 g 를 β 로 적는다. 반례 '유계가 아닌 섭동'은 예 3.1 의 −d²/dx² + x² + βx⁴ 과 같은 대상이다. 불변 부분공간을 축소 사상의 고정점으로 찾는 증명과 상수는 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[40.3], [40.4], [41.1], [41.2], pp. 195–199"
    checked: original
    note: "일차와 이차 보정의 식 (41.12)(p. 199), 겹친 준위에서 섭동을 먼저 대각화하는 순서를 견주었다. 가까운 준위일수록 영향이 크다는 p. 199 의 설명은 반례 '이웃한 준위가 가까우면'과 같은 발상이고, 일차 보정이 없으면 바닥상태의 준위가 언제나 내려간다는 그곳의 말은 이차 보정의 부호를 묻는 확인 질문과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이다. 작용소와 스펙트럼은 [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 것이다.

**가정.** $A$는 $H$의 자기수반작용소이고, 실수 $\lambda$와 $d > 0$이 $\operatorname{Sp}(A) \cap (\lambda - d, \lambda + d) = \{\lambda\}$를 만족하며, $M = \operatorname{Ker}(A - \lambda)$의 차원이 유한하고 $m$이다. $m \ge 1$이다. $P = \operatorname{proj}_M$을 $M$으로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]이라 하자. $B$는 [[space-of-bounded-operators|유계 작용소의 공간]] $\mathscr{L}(H)$의 [[self-adjoint-operator|자기수반]]인 원소이고, 실수 $g$에 대하여 $A_g = A + gB$는 정의역이 $D(A)$인 작용소이며
$$
\beta = \frac{|g|\,\lVert B \rVert_{\mathrm{op}}}{d} \le \frac{1}{8}
$$
이라 하자.

**줄인 분해 작용소.** $x \in H$에 대하여, $w \in D(A) \cap M^\perp$이고 $(A - \lambda)w = x - Px$인 $w$가 정확히 하나 있다. 이것을 $Sx$로 쓰고 $S$를 $\lambda$에서의 **줄인 분해 작용소**(reduced resolvent)라 한다. $S \in \mathscr{L}(H)$이고 $S$는 자기수반이며 $\lVert S \rVert_{\mathrm{op}} \le d^{-1}$, $SP = PS = o$이다. $M^\perp$에 $A$의 고유벡터로 이루어진 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]] $G$가 있고 $Ae = \lambda(e)e$이면
$$
Sx = \sum_{e \in G}\frac{\langle x, e \rangle}{\lambda(e) - \lambda}\,e
$$
이다.

**쓸 수 있는 때.** 풀 수 있는 작용소 $A$에 작은 유계 작용소를 더했고, 보려는 고윳값이 나머지 스펙트럼에서 $d$만큼 떨어져 있으며 $|g|\lVert B \rVert_{\mathrm{op}}$가 $d$보다 충분히 작을 때.

**절차.** 첫째, $M$의 정규직교 기저 $e_1, \dots, e_m$에서 $m \times m$ 행렬 $(\langle Be_k, e_j \rangle)$를 만들어 대각화한다. $m = 1$이면 수 $b = \langle Be, e \rangle$ 하나이다. 둘째, $g$에 고윳값 $\beta_j$를 곱한 것이 일차 보정이다. 셋째, $m = 1$이면 $w \perp e$인 $(A - \lambda)w = Be - be$의 해 $w = SBe$를 구한다. 고유벡터의 급수를 더하거나 미분방정식을 직접 푼다. 이차 보정은 $-g^2\langle w, Be \rangle$이다. 넷째, 아래의 나머지로 오차를 적는다.

**안 되는 때.** $|g|\lVert B \rVert_{\mathrm{op}}$가 $d$와 비슷하거나 더 클 때. 이웃한 고윳값이 아주 가까우면 $d$가 작아 쓸 수 있는 $g$의 범위가 좁으며, 이때는 가까운 고윳값들을 한데 모아 대각화한다. $\lambda$가 스펙트럼의 외딴 점이 아니면(연속스펙트럼에 잠겨 있으면) 쓸 수 없다. $B$가 유계가 아니면 이 항목은 아무것도 말하지 않는다.

다음이 성립한다.

1. (**고윳값이 남는다**) $A_g$는 자기수반이고, $\operatorname{Sp}(A_g) \cap [\lambda - \frac{d}{2}, \lambda + \frac{d}{2}]$는 $A_g$의 고윳값만으로 이루어지며, 그 고유공간의 차원의 합은 $m$이다. 특히 $m = 1$이면 그 구간의 스펙트럼은 한 점 $\lambda(g)$이고 고유공간은 $1$차원이다.

$m = 1$이고 $e$가 $M$의 단위벡터, $b = \langle Be, e \rangle$일 때 (2)–(4)가 성립한다.

2. (**일차**) $|\lambda(g) - \lambda - gb| \le \dfrac{2g^2\lVert B \rVert_{\mathrm{op}}^2}{d}$이다.
3. (**이차**) 다음이 성립한다.
   $$
   \begin{aligned}
   &|\lambda(g) - \lambda - gb + g^2\langle SBe, Be \rangle| \\
   &\quad \le \frac{9}{2}\,\frac{|g|^3\lVert B \rVert_{\mathrm{op}}^3}{d^2}
   \end{aligned}
   $$
4. (**고유벡터**) $A_g(e + v) = \lambda(g)(e + v)$이고 $v \in M^\perp$인 $v$가 정확히 하나 있고
   $$
   \begin{aligned}
   \lVert v \rVert &\le 2\beta, \\
   \lVert v + gSBe \rVert &\le \tfrac{9}{2}\beta^2
   \end{aligned}
   $$
   이다.
5. (**겹친 고윳값**) $m \ge 1$이라 하자. $y$를 $gPBy$로 보내는 $M$의 자기수반사상의 고윳값을 중복도만큼 적어 작은 것부터 $\mu_1 \le \dots \le \mu_m$, (1)의 고윳값을 중복도만큼 적어 $\lambda_1(g) \le \dots \le \lambda_m(g)$라 하면 모든 $j$에서
   $$
   |\lambda_j(g) - \lambda - \mu_j| \le \frac{3g^2\lVert B \rVert_{\mathrm{op}}^2}{d}
   $$
   이다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$. Operators and the spectrum are as in the entry on unbounded self-adjoint operators.

**Assumptions.** $A$ is a self-adjoint operator in $H$; a real $\lambda$ and $d > 0$ satisfy $\operatorname{Sp}(A) \cap (\lambda - d, \lambda + d) = \{\lambda\}$; $M = \operatorname{Ker}(A - \lambda)$ has finite dimension $m$. Then $m \ge 1$. Let $P = \operatorname{proj}_M$. $B \in \mathscr{L}(H)$ is self-adjoint, for real $g$ the operator $A_g = A + gB$ has domain $D(A)$, and
$$
\beta = \frac{|g|\,\lVert B \rVert_{\mathrm{op}}}{d} \le \frac{1}{8} .
$$

**Reduced resolvent.** For $x \in H$ there is exactly one $w \in D(A) \cap M^\perp$ with $(A - \lambda)w = x - Px$. It is written $Sx$, and $S$ is the **reduced resolvent** at $\lambda$. $S \in \mathscr{L}(H)$ is self-adjoint, $\lVert S \rVert_{\mathrm{op}} \le d^{-1}$ and $SP = PS = o$. If $M^\perp$ has an orthonormal basis $G$ of eigenvectors of $A$, $Ae = \lambda(e)e$, then
$$
Sx = \sum_{e \in G}\frac{\langle x, e \rangle}{\lambda(e) - \lambda}\,e .
$$

**When to use it.** A small bounded operator has been added to a solvable operator $A$, the eigenvalue in question is at distance $d$ from the rest of the spectrum, and $|g|\lVert B \rVert_{\mathrm{op}}$ is sufficiently smaller than $d$.

**Procedure.** First, for an orthonormal basis $e_1, \dots, e_m$ of $M$ form the $m \times m$ matrix $(\langle Be_k, e_j \rangle)$ and diagonalize it. For $m = 1$ it is the single number $b = \langle Be, e \rangle$. Second, $g$ times an eigenvalue $\beta_j$ is the first-order correction. Third, for $m = 1$ find the solution $w = SBe$ of $(A - \lambda)w = Be - be$ with $w \perp e$, by summing over eigenvectors or by solving the differential equation directly. The second-order correction is $-g^2\langle w, Be \rangle$. Fourth, state the error by the remainders below.

**When it fails.** When $|g|\lVert B \rVert_{\mathrm{op}}$ is comparable to $d$ or larger. If a neighbouring eigenvalue is very close, $d$ is small and the admissible range of $g$ is narrow; then the close eigenvalues are collected and diagonalized together. It cannot be used if $\lambda$ is not an isolated point of the spectrum (if it is embedded in continuous spectrum). If $B$ is unbounded, this entry says nothing.

The following hold.

1. (**The eigenvalues persist**) $A_g$ is self-adjoint, $\operatorname{Sp}(A_g) \cap [\lambda - \frac{d}{2}, \lambda + \frac{d}{2}]$ consists of eigenvalues of $A_g$ only, and the dimensions of their eigenspaces add up to $m$. In particular, for $m = 1$ the spectrum in this interval is a single point $\lambda(g)$ with a one-dimensional eigenspace.

If $m = 1$, $e$ is a unit vector of $M$ and $b = \langle Be, e \rangle$, then (2)–(4) hold.

2. (**First order**) $|\lambda(g) - \lambda - gb| \le \dfrac{2g^2\lVert B \rVert_{\mathrm{op}}^2}{d}$.
3. (**Second order**) We have
   $$
   \begin{aligned}
   &|\lambda(g) - \lambda - gb + g^2\langle SBe, Be \rangle| \\
   &\quad \le \frac{9}{2}\,\frac{|g|^3\lVert B \rVert_{\mathrm{op}}^3}{d^2} .
   \end{aligned}
   $$
4. (**Eigenvector**) There is exactly one $v \in M^\perp$ with $A_g(e + v) = \lambda(g)(e + v)$, and
   $$
   \begin{aligned}
   \lVert v \rVert &\le 2\beta, \\
   \lVert v + gSBe \rVert &\le \tfrac{9}{2}\beta^2 .
   \end{aligned}
   $$
5. (**Multiple eigenvalues**) Let $m \ge 1$. Let $\mu_1 \le \dots \le \mu_m$ be the eigenvalues, listed with multiplicity, of the self-adjoint map of $M$ that sends $y$ to $gPBy$, and let $\lambda_1(g) \le \dots \le \lambda_m(g)$ be the eigenvalues in (1), listed with multiplicity. Then for all $j$
   $$
   |\lambda_j(g) - \lambda - \mu_j| \le \frac{3g^2\lVert B \rVert_{\mathrm{op}}^2}{d} .
   $$
:::

## 직관

고윳값 $\lambda$가 이웃과 $d$만큼 떨어져 있으면, 크기가 $d$보다 훨씬 작은 $gB$는 $\lambda$를 조금 옮길 뿐 다른 것과 섞지 못합니다. 옮기는 양의 첫 어림은 $B$를 원래 상태에서 평균한 값 $gb$입니다. 상태의 변화는 아직 셈에 넣지 않았습니다.

$gB$는 상태도 조금 기울입니다. 기운 정도는 $-gSBe$이고, 에너지가 $\lambda(e')$인 상태 $e'$ 쪽으로는 $\frac{1}{\lambda(e') - \lambda}$에 비례합니다. 멀리 있는 상태는 잘 섞이지 않습니다. 이 기울기가 에너지를 한 번 더 바꾼 것이 이차 보정 $-g^2\sum\frac{|\langle Be, e' \rangle|^2}{\lambda(e') - \lambda}$입니다. $\lambda$가 가장 작은 고윳값이면 분모가 모두 양수이므로 이차 보정은 $0$ 이하입니다. 이웃한 상태가 바닥상태를 아래로 밀어 내는 것처럼 보입니다.

고윳값이 겹쳐 있으면 어떤 벡터를 $e$로 잡을지가 정해지지 않습니다. 작은 $g$라도 $M$의 안에서는 $d$라는 벽이 없기 때문에 상태를 크게 돌릴 수 있습니다. 그래서 $M$의 안에서는 섭동을 정확히 대각화하고, $M$의 밖으로 나가는 것만 작은 것으로 다룹니다.

## 증명

:::idea
$M$을 조금 기울인 부분공간 $\{y + Xy : y \in M\}$이 $A_g$의 불변 부분공간이 되게 하는 $X : M \to M^\perp$를 축소 사상의 고정점으로 찾는다. $A_g$를 이 부분공간에서 보면 $m \times m$ 행렬의 문제가 되고, 그 직교 여공간에서는 $\lambda$ 가까이에 스펙트럼이 없다.
:::

:::hint
$A_g(y + Xy) = y' + Xy'$을 $M$과 $M^\perp$의 성분으로 나누어 $X$의 방정식을 써라.
:::

:::hint
$x$가 기울인 부분공간과 직교하면 $\lVert Px \rVert \le \lVert X \rVert_{\mathrm{op}}\lVert x \rVert$이다.
:::

:::proof
유계가 아닌 자기수반작용소의 (9)에 의해 $\lambda$는 고윳값이므로 $m \ge 1$이고, $x \in D(A) \cap M^\perp$에서 $\lVert (A - \lambda)x \rVert \ge d\lVert x \rVert$이다. 같은 항목의 (8)에 의해 $A$를 $M^\perp$로 제한한 $A_{M^\perp}$는 자기수반이고, (5)의 (ii)에 의해 $A_{M^\perp} - \lambda$는 노름이 $d^{-1}$ 이하인 역을 갖는다. 그러므로 $S$는 잘 정해지고 $\lVert S \rVert_{\mathrm{op}} \le d^{-1}$이며, (5)의 (iv)에 의해 자기수반이다. 고유벡터의 기저가 있으면 적힌 급수는 그 항목의 (10)에 의해 $D(A)$에 들고 $A - \lambda$를 쓰면 $x - Px$가 된다. [[kato-rellich-theorem|가토–렐리히 정리]]의 (5)에 의해 $A_g$는 자기수반이다.

**불변 부분공간의 방정식.** $B = o$이거나 $g = 0$이면 모든 주장이 $X = o$, $v = 0$으로 성립하므로 $\beta > 0$이라 하자. $Q = i_H - P$라 하고 $B_{11} = PB|_M$, $B_{21} = QB|_M$, $B_{12} = PB|_{M^\perp}$, $B_{22} = QB|_{M^\perp}$로 쓴다. 유계 작용소 $X : M \to M^\perp$에 대하여
$$
\begin{aligned}
G(X) &= -gS(B_{21} + B_{22}X \\
&\qquad - XB_{11} - XB_{12}X)
\end{aligned}
$$
로 둔다. $G(X)$의 값은 $D(A) \cap M^\perp$에 든다. 괄호는 $(Q - XP)B(i_M + X)$이므로 $\lVert X \rVert_{\mathrm{op}} \le r$이면
$$
\lVert G(X) \rVert_{\mathrm{op}} \le \beta(1 + r)^2
$$
이다. $r = \frac{1}{2}$이면 이것은 $\frac{9}{32}$ 이하이다. $\lVert X \rVert_{\mathrm{op}}, \lVert Y \rVert_{\mathrm{op}} \le \frac{1}{2}$이면
$$
\begin{aligned}
&XB_{12}X - YB_{12}Y \\
&\quad = (X - Y)B_{12}X \\
&\qquad + YB_{12}(X - Y)
\end{aligned}
$$
이므로 $\lVert G(X) - G(Y) \rVert_{\mathrm{op}} \le 3\beta\lVert X - Y \rVert_{\mathrm{op}} \le \frac{3}{8}\lVert X - Y \rVert_{\mathrm{op}}$이다. $\mathscr{L}(M, M^\perp)$의 반지름 $\frac{1}{2}$인 닫힌 공은 완비이므로 [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $G(X) = X$인 $X$가 이 공에 정확히 하나 있다. $r_0 = \lVert X \rVert_{\mathrm{op}}$라 하면 $r_0 \le \frac{9}{32}$이고, 다시 $r_0 \le \beta(1 + \frac{9}{32})^2 \le 2\beta \le \frac{1}{4}$이다.

$K = B_{11} + B_{12}X : M \to M$이라 하자. $X = G(X)$의 양쪽에 $A - \lambda$를 쓰면 $(A - \lambda)Xy = -g(B_{21} + B_{22}X - XK)y$이고, 이것은 모든 $y \in M$에서
$$
\begin{aligned}
&A_g(y + Xy) \\
&\quad = (\lambda y + gKy) + X(\lambda y + gKy)
\end{aligned}
$$
라는 것이다. 곧 $F = \{y + Xy : y \in M\}$은 $D(A)$에 포함되는 $m$차원 부분공간이고 $A_g$의 값은 $F$에 머문다. $y$를 $y + Xy$로 보내는 $M \to F$로 옮겨 보면 $A_g|_F$는 $\lambda + gK$이다.

**(1).** 유계가 아닌 자기수반작용소의 (8)에 의해 $\operatorname{Sp}(A_g)$는 $A_g|_F$와 $A_g|_{F^\perp}$의 스펙트럼의 합집합이다. $\lVert gK \rVert_{\mathrm{op}} \le d\beta(1 + r_0) \le \frac{5}{32}d$이므로 $A_g|_F$의 고윳값은 모두 $\lambda$에서 $\frac{d}{2}$ 안에 있다. $A_g|_F$는 자기수반이므로 그 고유공간의 차원의 합은 $m$이다. $x \in D(A) \cap F^\perp$라 하자. 모든 $y \in M$에서 $\langle Px, y \rangle = -\langle x, Xy \rangle$이므로 $\lVert Px \rVert \le r_0\lVert x \rVert \le \frac{1}{4}\lVert x \rVert$이고
$$
\begin{aligned}
&\lVert (A_g - \lambda)x \rVert \\
&\quad \ge \lVert (A - \lambda)Qx \rVert - \lVert gBx \rVert \\
&\quad \ge \Bigl(\frac{\sqrt{15}}{4} - \frac{1}{8}\Bigr)d\lVert x \rVert \\
&\quad > \frac{4}{5}d\lVert x \rVert
\end{aligned}
$$
이다. 따라서 $|E - \lambda| \le \frac{d}{2}$이면 $\lVert (A_g - E)x \rVert \ge \frac{3}{10}d\lVert x \rVert$이고, (5)의 (ii)에 의해 $E$는 $A_g|_{F^\perp}$의 스펙트럼에 들지 않는다. 그러므로 구간 안의 스펙트럼은 $A_g|_F$의 고윳값뿐이고, 그 고유공간은 모두 $F$에 포함된다.

**(2)–(4).** $m = 1$이라 하고 $v = Xe$로 두자. $K$는 수 $c = \langle B(e + v), e \rangle$를 곱하는 사상이므로 $A_g(e + v) = (\lambda + gc)(e + v)$이고 $\lambda(g) = \lambda + gc$이다. 고유공간이 $1$차원이므로 $e$의 계수가 $1$인 고유벡터는 $e + v$뿐이다. $\lVert v \rVert = r_0 \le 2\beta$이므로
$$
\begin{aligned}
|\lambda(g) - \lambda - gb| &= |g\langle Bv, e \rangle| \\
&\le |g|\lVert B \rVert_{\mathrm{op}} \cdot 2\beta
\end{aligned}
$$
이고 이것이 (2)이다. $Se = 0$이므로 $X = G(X)$는 $v = -gS(Be + Bv - cv)$라는 것이다. $|c| \le \lVert B \rVert_{\mathrm{op}}(1 + \lVert v \rVert)$이므로
$$
\begin{aligned}
\lVert v + gSBe \rVert &\le \frac{|g|}{d}\lVert Bv - cv \rVert \\
&\le \beta\lVert v \rVert(2 + \lVert v \rVert) \\
&\le \beta \cdot 2\beta \cdot \tfrac{9}{4}
\end{aligned}
$$
이고 이것이 (4)이다. 마지막으로 $\langle Bv, e \rangle = \langle v, Be \rangle$이므로
$$
\begin{aligned}
&\lambda(g) - \lambda - gb + g^2\langle SBe, Be \rangle \\
&\quad = g\langle v + gSBe, Be \rangle
\end{aligned}
$$
이고, 오른쪽의 크기는 $|g|\lVert B \rVert_{\mathrm{op}} \cdot \frac{9}{2}\beta^2$ 이하이다.

**(5).** $X^*X$는 $M$의 양의 작용소이다. $D_0$을 $i_M + X^*X$의 [[square-root-and-polar-decomposition|양의 제곱근]]이라 하자. $X^*X$의 고윳값은 $0$ 이상 $r_0^2$ 이하이고 $\sqrt{1 + s} - 1 \le \frac{s}{2}$이므로 $\lVert D_0 - i_M \rVert_{\mathrm{op}} \le \frac{1}{2}r_0^2$이고 $\lVert D_0^{-1} \rVert_{\mathrm{op}} \le 1$이다. $\lVert y + Xy \rVert^2 = \langle (i_M + X^*X)y, y \rangle = \lVert D_0y \rVert^2$이므로 $y$를 $(i_M + X)D_0^{-1}y$로 보내는 것은 $M$에서 $F$로 가는 전사인 유니터리 사상이고, 이것으로 옮긴 $A_g|_F$는 $\lambda + gK'$, $K' = D_0KD_0^{-1}$이다. 따라서 $gK'$은 자기수반이다.
$$
\begin{aligned}
&K' - B_{11} = B_{12}X \\
&\quad + \bigl((D_0 - i_M)K \\
&\qquad - K(D_0 - i_M)\bigr)D_0^{-1}
\end{aligned}
$$
이고 $\lVert K \rVert_{\mathrm{op}} \le (1 + r_0)\lVert B \rVert_{\mathrm{op}}$이므로
$$
\begin{aligned}
&\lVert K' - B_{11} \rVert_{\mathrm{op}} \\
&\quad \le \bigl(r_0 + r_0^2(1 + r_0)\bigr)\lVert B \rVert_{\mathrm{op}} \\
&\quad \le \tfrac{21}{16}r_0\lVert B \rVert_{\mathrm{op}} \le 3\beta\lVert B \rVert_{\mathrm{op}}
\end{aligned}
$$
이다. $M$을 내적 $\operatorname{Re}\langle \cdot, \cdot \rangle$의 $2m$차원 실내적공간으로 보면 $gK'$과 $gB_{11}$은 자기수반이고 고윳값은 그대로이며 중복도만 두 배가 된다. [[weyl-inequalities-for-eigenvalues|고윳값의 바일 부등식]]의 (2)의 (iii)에 의해 크기순으로 적은 고윳값의 차이는 $|g| \cdot 3\beta\lVert B \rVert_{\mathrm{op}} = 3g^2\lVert B \rVert_{\mathrm{op}}^2/d$ 이하이다.
:::

## 예시와 반례

:::example[기울어진 상자: 이차 보정을 닫힌 식으로]
$(0, 1)$에서 $A$를 $-\frac{1}{2}\mathsf{D}^2$의 디리클레 작용소, $B$를 $x$를 곱하는 작용소라 합시다. 고윳값은 $\frac{k^2\pi^2}{2}$, 고유벡터는 $\sqrt{2}\sin k\pi x$입니다. $\lambda = \frac{\pi^2}{2}$이면 $d = \frac{3\pi^2}{2} \approx 14.80$이고 $\lVert B \rVert_{\mathrm{op}} \le 1$이므로 $|g| \le 1.85$에서 쓸 수 있습니다.

일차 보정은 $b = 2\int_0^1x\sin^2\pi x\,dx = \frac{1}{2}$입니다. 이차 보정을 위해 $w(0) = w(1) = 0$이고 $e$와 직교하는
$$
-\tfrac{1}{2}w'' - \tfrac{\pi^2}{2}w = (x - \tfrac{1}{2})\sqrt{2}\sin\pi x
$$
의 해를 구하면
$$
\begin{aligned}
w(x) &= \frac{\sqrt{2}}{4\pi^2}\bigl((1 - 2x)\sin\pi x \\
&\qquad - 2\pi x(1 - x)\cos\pi x\bigr)
\end{aligned}
$$
입니다. 적분하면 $\langle w, Be \rangle = \frac{15 - \pi^2}{24\pi^4} = 0.0021945\ldots$이고
$$
\lambda(g) \approx \frac{\pi^2}{2} + \frac{g}{2} - \frac{15 - \pi^2}{24\pi^4}g^2
$$
입니다. $g = 1$일 때 이 식은 $5.43260768$이고, 큰 행렬로 계산한 값은 $5.43260786$입니다. (3)이 보장하는 오차 $0.021$은 실제 오차 $1.8 \times 10^{-7}$보다 훨씬 큽니다. 한계는 가장 나쁜 $B$까지 생각한 것이고, 여기서는 상자를 가운데에 대하여 뒤집으면 $x - \frac{1}{2}$의 부호만 바뀌므로 삼차항이 $0$이기도 합니다.
:::

:::example[정사각형 상자의 겹친 준위]
$(0, 1)^2$의 디리클레 작용소 $-\frac{1}{2}\operatorname{lap}$의 고윳값 $\lambda = \frac{5\pi^2}{2}$의 고유공간은 $e_{12} = 2\sin\pi x_1\sin2\pi x_2$와 $e_{21} = 2\sin2\pi x_1\sin\pi x_2$가 생성합니다. 이웃한 고윳값은 $\pi^2$과 $4\pi^2$이므로 $d = \frac{3\pi^2}{2}$입니다. $B$가 $x_1x_2$를 곱하는 작용소이면
$$
\begin{gathered}
\langle Be_{12}, e_{12} \rangle = \langle Be_{21}, e_{21} \rangle = \frac{1}{4}, \\
\langle Be_{12}, e_{21} \rangle = \Bigl(-\frac{16}{9\pi^2}\Bigr)^2 = \frac{256}{81\pi^4}
\end{gathered}
$$
입니다. $2 \times 2$ 행렬의 고윳값은 $\frac{1}{4} \pm 0.03245$이고, 고유벡터는 $\frac{1}{\sqrt{2}}(e_{12} \pm e_{21})$입니다. 겹쳐 있던 두 준위는 일차에서 $0.0649|g|$만큼 벌어집니다. $e_{12}$를 그대로 두고 $\langle Be_{12}, e_{12} \rangle$만 계산했다면 갈라짐을 놓쳤을 것입니다.
:::

:::counterexample[이웃한 준위가 가까우면]
$H = \mathbb{C}^2$이고
$$
A = \begin{pmatrix}0 & 0 \\ 0 & \delta\end{pmatrix}, \qquad B = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}
$$
이며 $\delta > 0$이라 합시다. $\lambda = 0$이면 $d = \delta$이고, 정확한 값은 $\lambda(g) = \frac{\delta}{2} - \sqrt{\frac{\delta^2}{4} + g^2}$입니다. 이차식 $-\frac{g^2}{\delta}$은 $|g|$가 $\delta$보다 훨씬 작을 때만 맞습니다. $g = \delta$이면 정확한 값은 $-0.618\delta$인데 이차식은 $-\delta$입니다. $g$가 더 크면 정확한 값은 $-|g|$에 가까워지고 이차식은 전혀 다른 수가 됩니다. 이때는 두 준위를 함께 대각화해야 합니다.
:::

:::counterexample[유계가 아닌 섭동]
조화진동자에 $gx^4$을 더하는 문제에서 $B = x^4$은 유계가 아니므로 이 항목을 쓸 수 없습니다. $g > 0$이면 $x^4$이 에너지를 키우지만 $g < 0$이면 퍼텐셜이 멀리에서 $-\infty$로 가므로, $|g|$가 아무리 작아도 $g$의 부호에 따라 문제의 성격이 달라집니다. 일차와 이차의 식을 기계적으로 계산할 수는 있지만 그 오차에 대해서는 여기서 아무 말도 하지 않았습니다.
:::

## 확인 질문

:::check[$B = i_H$이면 (2)와 (3)의 왼쪽은 얼마인가?]
둘 다 $0$입니다. $\lambda(g) = \lambda + g$이고 $b = 1$이며, $SBe = Se = 0$이므로 이차 보정도 $0$입니다.
:::

:::check[$\lambda = \min\operatorname{Sp}(A)$이고 $m = 1$이면 $-g^2\langle SBe, Be \rangle$의 부호는 무엇이고 언제 $0$인가?]
$M^\perp$에서 $A - \lambda \ge d > 0$이므로 $\langle SBe, Be \rangle \ge 0$이고 이차 보정은 $0$ 이하입니다. $g \ne 0$일 때 $0$인 것은 정확히 $SBe = 0$, 곧 $Be = be$일 때입니다. 그때 $e$는 $A_g$의 고유벡터이기도 하고 $\lambda(g) = \lambda + gb$입니다.
:::
