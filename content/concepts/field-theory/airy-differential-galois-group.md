---
title: 에어리 방정식의 미분 갈루아 군
title_en: The Differential Galois Group of the Airy Equation
aliases: [에어리 방정식의 갈루아 군, 에어리 함수의 대수적 독립, 자리스키 닫힌 부분군의 리 대수]
kind: theorem
field: field-theory
msc: ["12H05", "34M15", "20G20"]
level: undergrad
summary: 해의 두 번 미분이 홀수 차수의 다항식과 해의 곱인 방정식의 미분 갈루아 군은 이차 특수선형군 전체이다. 따라서 에어리 방정식의 영이 아닌 해와 그 도함수는 유리함수체 위에서 대수적으로 독립이다.
requires: [differential-galois-group, picard-vessiot-extension, picard-vessiot-extension-from-solutions, fixed-field-of-the-differential-galois-group, wronskian-over-a-differential-field, coordinate-ring-of-invertible-matrices, linear-equations-on-a-disk, field-of-meromorphic-functions, riccati-equation-and-liouvillian-solutions, airy-equation-has-no-liouvillian-solutions, noether-normalization, finitely-generated-algebra, integral-element-over-a-ring, lying-over-and-going-up, adjugate-over-a-commutative-ring, matrix-space-metric, matrix-exponential, complex-matrix-exponential-laws, complex-power-series-is-holomorphic, identity-theorem, closed-matrix-group, special-linear-group, lie-algebra-of-a-matrix-group, dimension-of-a-matrix-group, lie-algebras-of-classical-groups, complex-linear-groups-are-path-connected, neighborhood-generates-connected-matrix-group, pigeonhole-principle, trace-over-a-field, rank-nullity-over-a-field, eigenvalue-over-a-field, polynomials-vanishing-everywhere-in-several-variables, dimension-and-algebraic-independence, quadratic-potentials-with-liouvillian-solutions]
proof: full
sources:
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "2.2절, p.14 의 첫 문단, Theorem 6, p.14–15"
    checked: original
    note: "계수가 다항식이고 리우빌 해가 없으면 군이 SL(2, ℂ) 라는 결론이 같다. 출처는 홀수 차수에서 리우빌 해가 없다는 코바시치의 지적으로부터 군이 SL(2, ℂ) 라고 적고, 짝수 차수는 코바시치의 알고리즘으로 다룬다. 여기서는 군의 리 대수가 복소 부분공간이라는 것과 군이 어떤 직선도 유한 개의 직선으로만 옮기지 않는다는 것으로 리 대수의 차원을 3 으로 정한다."
  - ref: singer-differential-galois
    loc: "1.4절, Example 1.4.4, p.28; Example 1.4.11, p.30–31; Examples 1.4.31 (2), p.38"
    checked: original
    note: "출처는 무한대의 가까이에서 수렴하는 급수의 체 위에서 에어리 방정식을 보고, 형식적인 갈루아 군과 스토크스 행렬에서 그 체 위의 군이 SL₂(ℂ) 임을 얻는다. 여기의 (2)는 유리함수체 위의 군에 관한 것이고 스토크스 행렬을 쓰지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
피카르–베시오 확대와 생성하는 기본해 행렬은 [[picard-vessiot-extension|피카르–베시오 확대]], $\Gamma_F$와 $\sigma_g$는 [[differential-galois-group|미분 갈루아 군]], $GL_n(\mathbb{C})$의 자리스키 닫힌 부분군과 좌표환 $\mathbb{C}[X, D^{-1}]$은 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 것이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], $SL_2(\mathbb{C})$는 [[special-linear-group|특수선형군]], 대수적으로 독립은 [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]], $\operatorname{Mer}(\mathbb{C})$와 $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]]의 것이다.

먼저 행렬군에 관한 사실 하나를 말한다.

1. (**자리스키 닫힌 부분군의 리 대수**) $G$가 $GL_n(\mathbb{C})$의 자리스키 닫힌 부분군이면 $G$는 [[closed-matrix-group|닫힌 행렬군]]이고 다음이 성립한다.
   - (i) $\operatorname{Lie}(G)$는 $M_{n \times n}(\mathbb{C})$의 $\mathbb{C}$ 위의 부분공간이다.
   - (ii) $\operatorname{Lie}(G) = \{O\}$인 것은 정확히 $G$가 유한군일 때이다.

이제 $r \in \mathbb{C}[z]$가 $0$이 아니고 차수가 홀수라 하자. $r = z$이면 [[airy-equation-has-no-liouvillian-solutions|에어리 방정식]]의 경우이다. $K = \mathbb{C}(z)$이고
$$
A = \begin{pmatrix} 0 & 1 \\ r & 0 \end{pmatrix}
$$
이며 $E$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대, $F$가 $E$를 생성하는 기본해 행렬이라 하자.

2. (**갈루아 군**) $\Gamma_F = SL_2(\mathbb{C})$이다.
3. (**대수적 독립**) $y \in E$, $y \ne 0$이고 $y'' = ry$이면 $y$와 $y'$은 $\mathbb{C}(z)$ 위에서 대수적으로 독립이다.
4. (**정함수 해**) 영함수가 아닌 정함수 $y$가 $\mathbb{C}$에서 $y'' = ry$를 만족하면, $y$와 $y'$은 $\mathbb{C}(z)$ 위에서 대수적으로 독립이다. 곧 $P(z, y, y') = 0$인 $0$이 아닌 복소 계수의 다항식 $P$는 없다.
:::

:::english
Picard–Vessiot extensions and generating fundamental matrices, the group $\Gamma_F$ and the automorphisms $\sigma_g$, Zariski closed subgroups of $GL_n(\mathbb{C})$ and the coordinate ring $\mathbb{C}[X, D^{-1}]$ are those of the corresponding items. So are $\operatorname{Lie}(G)$, $SL_2(\mathbb{C})$, algebraic independence, $\operatorname{Mer}(\mathbb{C})$ and $\mathbb{C}(z)$.

We begin with a fact about matrix groups.

1. (**The Lie algebra of a Zariski closed subgroup**) If $G$ is a Zariski closed subgroup of $GL_n(\mathbb{C})$, then $G$ is a closed matrix group and the following hold.
   - (i) $\operatorname{Lie}(G)$ is a subspace of $M_{n \times n}(\mathbb{C})$ over $\mathbb{C}$.
   - (ii) $\operatorname{Lie}(G) = \{O\}$ exactly when $G$ is a finite group.

Now let $r \in \mathbb{C}[z]$ be nonzero of odd degree; $r = z$ is the case of the Airy equation. Let $K = \mathbb{C}(z)$,
$$
A = \begin{pmatrix} 0 & 1 \\ r & 0 \end{pmatrix},
$$
let $E$ be a Picard–Vessiot extension for $Y' = AY$ over $K$ and $F$ a fundamental matrix generating $E$.

2. (**The Galois group**) $\Gamma_F = SL_2(\mathbb{C})$.
3. (**Algebraic independence**) If $y \in E$, $y \ne 0$ and $y'' = ry$, then $y$ and $y'$ are algebraically independent over $\mathbb{C}(z)$.
4. (**Entire solutions**) If an entire function $y$ that is not the zero function satisfies $y'' = ry$ on $\mathbb{C}$, then $y$ and $y'$ are algebraically independent over $\mathbb{C}(z)$. That is, there is no nonzero polynomial $P$ with complex coefficients such that $P(z, y, y') = 0$.
:::

## 직관

미분 갈루아 군은 "대수의 눈으로는 구별할 수 없는 해들을 서로 바꾸는" 행렬의 모임입니다. 해들 사이에 대수적인 관계가 많을수록 바꿀 수 있는 자유가 줄어 군이 작아집니다. 에어리 방정식의 해들에는 론스키안이 상수라는 관계 하나만 있고, 그래서 군은 행렬식이 $1$이라는 조건만 남은 $SL_2(\mathbb{C})$ 전체입니다. 놀이터에 규칙이 하나뿐이면 그 규칙을 어기지 않는 움직임이 모두 허락되는 것과 같습니다.

증명은 군이 작을 수 없다는 것을 보입니다. 이 군이 작다면 평면 $\mathbb{C}^2$의 어떤 직선이 몇 개의 직선 사이만 오갑니다. 그런 직선은 로그 미분이 대수적인 해를 주고, 그것은 리우빌 해입니다. 리우빌 해가 없다는 것을 이미 알고 있으므로 군은 클 수밖에 없습니다.

"작다"를 재는 자는 리 대수입니다. $SL_2(\mathbb{C})$의 리 대수는 대각합이 $0$인 행렬의 삼차원 공간이고, 그 안에서 차원이 $0$, $1$, $2$인 경우를 하나씩 지웁니다.

## 증명

:::idea
(1)의 (ii)는 무한한 $G$가 이산일 수 없다는 것이다. 뇌터 정규화로 $G$ 안에 유계인 무한 부분집합을 찾는다. (2)는 직선의 궤도가 모두 무한이라는 것에서, 리 대수의 복소 차원이 $1$이나 $2$이면 $\Gamma_F$가 어떤 행렬의 고유직선들을 서로 옮겨 모순임을 보인다. (3)은 관계식 하나에 $SL_2(\mathbb{C})$ 전체를 작용시킨다.
:::

:::hint
1. 유계인 무한집합의 두 원소 $g \ne h$가 가까우면 $g^{-1}h$는 $I$에 가깝습니다.
2. $gXg^{-1} = \lambda X$이고 $w$가 $X$의 고유벡터이면 $gw$는 무엇인가?
3. $SL_2(\mathbb{C})$는 $0$이 아닌 벡터를 $0$이 아닌 모든 벡터로 옮깁니다.
:::

:::proof
**(1)** [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 (5)의 (i)에 의해 $G$는 $GL_n(\mathbb{C})$에서 다항식 $f_1, \dots, f_l \in \mathbb{C}[X]$의 공통 영점 전체이다. 다항식은 연속이므로 $G$는 $GL_n(\mathbb{C})$과 $M_{n \times n}(\mathbb{C})$의 닫힌집합의 교집합이고, [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 닫힌 행렬군이다.

(i) $\operatorname{Lie}(G)$는 $\mathbb{R}$ 위의 부분공간이므로([[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 (1)), $X \in \operatorname{Lie}(G)$이고 $\zeta \in \mathbb{C}$이면 $\zeta X \in \operatorname{Lie}(G)$임을 보이면 된다. [[matrix-exponential|행렬 지수]]의 (5)에 의해 $\exp(\zeta X)$의 성분은 모든 $\zeta$에서 수렴하는 $\zeta$의 멱급수이고, 따라서 $\zeta$의 정함수이다([[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (4)). $\varphi_j(\zeta) = f_j(\exp(\zeta X))$도 정함수이고, $\exp(tX) \in G$이므로 모든 실수 $t$에서 $\varphi_j(t) = 0$이다. [[identity-theorem|일치 정리]]의 (1)에 의해 $\varphi_j = 0$이다. $\exp(\zeta X)$는 가역이므로([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)) 모든 $\zeta \in \mathbb{C}$에서 $\exp(\zeta X) \in G$이다. 특히 모든 실수 $t$에서 $\exp(t\zeta X) \in G$이므로 $\zeta X \in \operatorname{Lie}(G)$이다.

(ii) [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]]의 (1)에 의해 $\operatorname{Lie}(G) = \{O\}$인 것은 $G$가 이산이라는 것과 같다. $G$가 유한군이면 그 (2)에 의해 이산이다. $G$가 무한집합이라 하고, $G$가 이산이 아님을 보이자.

먼저 좌표환을 본다. $\mathfrak{a}$를 $G$의 모든 점에서 $0$인 $P \in \mathbb{C}[X, D^{-1}]$ 전체라 하면 $\mathfrak{a}$는 진아이디얼이고 $\mathbf{Z}_{GL}(\mathfrak{a}) = G$이다. $R = \mathbb{C}[X, D^{-1}]/\mathfrak{a}$는 $\mathbb{C}$ 위의 유한생성 가환 대수이고, $x \in R$과 $g \in G$마다 값 $x(g)$가 정해지며 이것은 덧셈과 곱셈을 지킨다. $R$은 유한차원이 아니다. 유한차원이면 $X_{i,j}$의 상의 거듭제곱들이 일차종속이라 $q(X_{i,j}) \in \mathfrak{a}$인 $0$이 아닌 한 변수 다항식 $q$가 있고, $G$의 원소의 $(i, j)$ 성분은 $q$의 근이므로 유한 개의 값만 갖는다. 모든 $i, j$에서 그러면 $G$가 유한집합이 되어 모순이다.

다음으로 $R$을 다항식환의 유한 확대로 본다. [[noether-normalization|뇌터 정규화]]의 (1)과 (3)에 의해 $d \ge 1$이고 대수적으로 독립인 $p_1, \dots, p_d \in R$이 있어 $R$은 $R_0 = \mathbb{C}[p_1, \dots, p_d]$의 유한 확대이다. $c \in \mathbb{C}$라 하자. 모든 $f$에서 $f(p_1, \dots, p_d)$를 $f(c, 0, \dots, 0)$으로 보내는 환 준동형 $R_0 \to \mathbb{C}$의 핵 $\mathfrak{n}_c$는 $R_0$의 극대 아이디얼이다. $R$은 극대 조건을 갖고([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (4)) $R_0$의 정수적 확대이므로([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (i)), [[lying-over-and-going-up|누워 있기와 올라가기]]의 (2)에 의해 $\mathfrak{n}_c$ 위에 $R$의 소 아이디얼이 있다. 그것의 $\mathbb{C}[X, D^{-1}]$에서의 역상은 $\mathfrak{a}$를 포함하는 진아이디얼이므로, [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 (6)에 의해 공통 영점 $g_c$를 갖는다. $g_c \in G$이고 $p_1(g_c) = c$이며 $i \ge 2$이면 $p_i(g_c) = 0$이다. 그러므로
$$
\begin{aligned}
T = \{g \in G : {}&|p_1(g)| \le 1, \\
&i \ge 2 \text{이면 } p_i(g) = 0\}
\end{aligned}
$$
에서 $p_1$은 $|c| \le 1$인 모든 복소수 $c$를 값으로 갖는다. 따라서 $T$는 무한집합이다.

$T$는 유계이다. $x$를 $X_{i,j}$나 $D^{-1}$의 상이라 하자. $x$는 $R_0$ 위에서 정수적이므로 $m \ge 1$과 $a_0, \dots, a_{m-1} \in R_0$으로 $x^m + \sum_{k<m} a_kx^k = 0$이다. $g \in T$이면 $a_k(g)$는 $c = p_1(g)$의 다항식의 값이고 $|c| \le 1$이므로, $T$ 위에서 $|a_k(g)| \le M_k$인 실수 $M_k$가 있다. 그러면 $|x(g)| \le 1 + \sum_k M_k$이다($|x(g)| > 1$이면 등식을 $x(g)^{m-1}$으로 나눈다). 따라서 $T$의 원소 $g$의 성분과 $(\det g)^{-1}$은 유계이고, $g^{-1} = (\det g)^{-1}\operatorname{adj} g$([[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (3))의 성분도 유계이다. $M_0 > 0$이 있어 모든 $g \in T$에서 $\lVert g \rVert_F \le M_0$, $\lVert g^{-1} \rVert_F \le M_0$이다.

이제 $G$가 이산이라 하자. $\varepsilon > 0$이 있어 $I_n$이 아닌 모든 $a \in G$에서 $\lVert a - I_n \rVert_F \ge \varepsilon$이다. $g, h \in T$, $g \ne h$이면 $g^{-1}h \ne I_n$이므로
$$
\begin{aligned}
\varepsilon &\le \lVert g^{-1}h - I_n \rVert_F \\
&= \lVert g^{-1}(h - g) \rVert_F \\
&\le M_0\lVert h - g \rVert_F
\end{aligned}
$$
이다([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (2)의 (i)). 곧 $T$의 서로 다른 두 원소는 $\dfrac{\varepsilon}{M_0}$ 이상 떨어져 있다. 한편 $T$의 원소의 성분의 실수부와 허수부는 모두 $[-M_0, M_0]$에 있다. 이 구간을 길이가 $\dfrac{\varepsilon}{4n^2M_0}$보다 작은 유한 개의 구간으로 나누면, 행렬은 $2n^2$개의 실수부와 허수부가 각각 어느 구간에 드는지에 따라 유한 개의 종류로 나뉜다. $T$가 무한집합이라 종류의 수보다 많은 원소를 가지므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 같은 종류의 서로 다른 $g, h \in T$가 있다. 그러면 $h - g$의 성분의 실수부와 허수부의 절댓값의 합이 $\dfrac{\varepsilon}{2M_0}$ 이하이므로 $\lVert h - g \rVert_F < \dfrac{\varepsilon}{M_0}$이 되어([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (i)) 모순이다. 그러므로 $G$는 이산이 아니다.

**(2)** $\Gamma = \Gamma_F$라 하자. $\Gamma$는 $GL_2(\mathbb{C})$의 자리스키 닫힌 부분군이고, $A$의 대각합이 $0$이므로 $\Gamma \subseteq SL_2(\mathbb{C})$이다([[differential-galois-group|미분 갈루아 군]]의 (2)의 (i)과 (5)).

**1단계: 직선의 궤도는 무한하다.** $v \in \mathbb{C}^2$, $v \ne 0$이라 하고 $Fv$의 첫 성분을 $y_v$라 하자. $(Fv)' = AFv$이므로 둘째 성분은 $y_v'$이고 $y_v'' = ry_v$이다. $F$가 가역이라 $Fv \ne 0$이므로 $y_v \ne 0$이다. $u_v = \dfrac{y_v'}{y_v}$로 두자. $g \in \Gamma$이면 $\sigma_g(Fv) = Fgv$이므로 $\sigma_g(u_v) = u_{gv}$이다. 또 $u_v = u_w$이면 두 열이 $Fv$, $Fw$인 행렬의 행렬식이 $0$이고, $F$가 가역이므로 $v$와 $w$는 같은 직선 위에 있다. 거꾸로도 같다. 그러므로 $\Gamma$에 의한 직선 $\mathbb{C}v$의 궤도가 유한집합이면 $u_v$의 궤도도 유한집합이고, [[fixed-field-of-the-differential-galois-group|미분 갈루아 군의 고정체]]의 (4)에 의해 $u_v$는 $K$ 위에서 대수적이다. $u_v' + u_v^2 = r$이므로 $K$의 유한 확대 $K(u_v)$ 안에 리카티 방정식의 해가 있고, [[riccati-equation-and-liouvillian-solutions|리카티 방정식과 리우빌 해]]의 (2)에 의해 $y'' = ry$는 $0$ 아닌 리우빌 해를 갖는다. 이것은 [[airy-equation-has-no-liouvillian-solutions|에어리 방정식은 리우빌 해를 갖지 않는다]]의 (1)에 모순이다. 따라서 $\mathbb{C}^2$의 원점을 지나는 모든 직선의 $\Gamma$에 의한 궤도는 무한집합이다.

**2단계: 리 대수의 차원.** 1단계에 의해 $\Gamma$는 무한군이다. $\mathfrak{g} = \operatorname{Lie}(\Gamma)$는 (1)에 의해 $\{O\}$이 아닌 $\mathbb{C}$ 위의 부분공간이다. $\Gamma \subseteq SL_2(\mathbb{C})$이므로 $\mathfrak{g} \subseteq \operatorname{Lie}(SL_2(\mathbb{C}))$이고, 이것은 대각합이 $0$인 행렬 전체 $\mathfrak{sl}_2(\mathbb{C})$이다([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (2)). 모든 $g \in \Gamma$, $Y \in \mathfrak{g}$에서 $gYg^{-1} \in \mathfrak{g}$이다([[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 (2)). $\mathfrak{sl}_2(\mathbb{C})$는 $\mathbb{C}$ 위에서 삼차원이므로 $\dim_{\mathbb{C}} \mathfrak{g}$는 $1$, $2$, $3$ 가운데 하나이다.

차원이 $1$이나 $2$라고 하자. 다음을 만족하는 $X \in \mathfrak{sl}_2(\mathbb{C})$, $X \ne O$가 있음을 보인다: 모든 $g \in \Gamma$에서 $gXg^{-1} = \lambda X$인 $\lambda \in \mathbb{C}$, $\lambda \ne 0$이 있다. 차원이 $1$이면 $\mathfrak{g} = \mathbb{C}X$인 $X$를 잡는다. 차원이 $2$이면
$$
\begin{aligned}
\mathfrak{h} = \{&X \in \mathfrak{sl}_2(\mathbb{C}) : \\
&\text{모든 } Y \in \mathfrak{g} \text{에서 } \operatorname{tr}(XY) = 0\}
\end{aligned}
$$
를 본다.
$$
X = \begin{pmatrix} x_1 & x_2 \\ x_3 & -x_1 \end{pmatrix}, \quad Y = \begin{pmatrix} a & b \\ c & -a \end{pmatrix}
$$
이면 $\operatorname{tr}(XY) = 2ax_1 + cx_2 + bx_3$이다. $\mathfrak{g}$의 기저 두 개에서 나온 두 일차방정식의 계수벡터 $(2a, c, b)$는 일차독립이므로 $\mathfrak{h}$는 일차원이다([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)). $X \in \mathfrak{h}$이고 $g \in \Gamma$, $Y \in \mathfrak{g}$이면 $\operatorname{tr}(gXg^{-1}Y) = \operatorname{tr}(X\,g^{-1}Yg) = 0$이므로([[trace-over-a-field|체 위의 대각합]]의 (3)) $gXg^{-1} \in \mathfrak{h}$이다. 그래서 $\mathfrak{h} = \mathbb{C}X$인 $X$를 잡으면 된다.

이 $X$는 스칼라행렬이 아니다. 대각합이 $0$인 스칼라행렬은 $O$뿐이기 때문이다. $\mu^2 = -\det X$인 $\mu \in \mathbb{C}$에 대하여 $\det(X - \mu I_2) = \mu^2 + \det X = 0$이므로 $X$는 고윳값을 갖는다. $X$의 고유벡터가 생성하는 직선을 고유직선이라 하자. 서로 다른 두 고유직선이 같은 고윳값을 가지면 $X$는 스칼라행렬이므로, 서로 다른 고유직선의 고윳값은 서로 다르다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (iii)에 의해 고유직선은 하나이거나 둘이다. $w \in \mathbb{C}^2$가 고윳값 $\mu$의 고유벡터이고 $g \in \Gamma$이면 $gX = \lambda Xg$이므로
$$
X(gw) = \lambda^{-1}gXw = \lambda^{-1}\mu\,(gw)
$$
이다. 곧 $\Gamma$의 원소는 고유직선을 고유직선으로 옮기고, 고유직선의 궤도는 유한집합이다. 이것은 1단계에 모순이다.

**3단계: 결론.** 따라서 $\dim_{\mathbb{C}} \mathfrak{g} = 3$이고 $\operatorname{Lie}(\Gamma) = \mathfrak{sl}_2(\mathbb{C}) = \operatorname{Lie}(SL_2(\mathbb{C}))$이다. [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]]의 (3)에 의해 $\Gamma$는 $SL_2(\mathbb{C})$에서 열린집합이다. $SL_2(\mathbb{C})$는 연결이므로([[complex-linear-groups-are-path-connected|복소 일반선형군과 복소 특수선형군의 경로연결성]]의 (2)) [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]의 (1)과 (2)에 의해 $\Gamma = SL_2(\mathbb{C})$이다.

**(3)** 열 $\begin{pmatrix} y \\ y' \end{pmatrix}$은 $Y' = AY$의 해이므로 [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (4)의 (ii)에 의해 $\begin{pmatrix} y \\ y' \end{pmatrix} = Fv$인 $v \in \mathbb{C}^2$가 있고, $y \ne 0$이므로 $v \ne 0$이다. $P \in K[U_1, U_2]$가 $0$이 아니고 $P(y, y') = 0$이라 하자. $g \in SL_2(\mathbb{C})$이면 (2)에 의해 $\sigma_g$가 있고, $\sigma_g$는 $K$의 원소를 고정하고 $Fv$를 $Fgv$로 보낸다. 그러므로 모든 $g \in SL_2(\mathbb{C})$에서 $P(Fgv) = 0$이다.

$w \in \mathbb{C}^2$, $w \ne 0$이면 $gv = w$인 $g \in SL_2(\mathbb{C})$가 있다. $v$와 $w$를 각각 첫 열로 갖는 행렬식 $1$인 행렬 $g_1$, $g_2$를 잡고 $g = g_2g_1^{-1}$로 두면 된다. 따라서 $\mathbb{C}^2$의 $0$이 아닌 모든 $w$에서 $P(Fw) = 0$이다. $E$ 위의 다항식 $R_1(U_1, U_2) = P\bigl(F(U_1, U_2)^T\bigr)$는 두 성분이 모두 $\mathbb{C}^{\times}$에 속하는 모든 점에서 $0$이고 $\mathbb{C}^{\times}$는 $E$의 무한 부분집합이므로, [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $R_1 = 0$이다. 여기에 $F^{-1}(U_1, U_2)^T$를 대입하면 $P = 0$이다. 이것은 모순이다.

**(4)** $r$은 정함수이므로 [[linear-equations-on-a-disk|원판 위의 선형 미분방정식]]의 (2)를 $\mathbb{C}$ 전체에 쓰면 $F(0) = I_2$인 $\mathbb{C}$ 위의 기본해 행렬 $F$가 있고, $\begin{pmatrix} y \\ y' \end{pmatrix} = Fv$인 $v \in \mathbb{C}^2$가 있다. [[picard-vessiot-extension-from-solutions|해로 만든 피카르–베시오 확대]]의 (2)에 의해 $E = \mathbb{C}(z)(F) \subseteq \operatorname{Mer}(\mathbb{C})$는 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $F$가 $E$를 생성한다. $y \in E$이고 $y \ne 0$이므로 (3)이 성립한다. $P(z, y, y') = 0$인 $0$이 아닌 복소 계수의 다항식 $P$는 $\mathbb{C}(z)$ 위의 $0$이 아닌 관계이므로 있을 수 없다.
:::

## 예시와 반례

:::example[에어리 방정식의 두 해와 론스키안]
$r = z$이고 $F$가 $F(0) = I_2$인 기본해 행렬이면
$$
F = \begin{pmatrix} y_1 & y_2 \\ y_1' & y_2' \end{pmatrix}
$$
이고 $y_1(0) = 1$, $y_1'(0) = 0$, $y_2(0) = 0$, $y_2'(0) = 1$입니다. $(y_1y_2' - y_2y_1')' = y_1 \cdot zy_2 - y_2 \cdot zy_1 = 0$이므로 $\det F = 1$입니다. $y_1$과 $y_1'$ 사이에는 다항식 관계가 없지만, 네 함수 $y_1, y_2, y_1', y_2'$ 사이에는 $y_1y_2' - y_2y_1' = 1$이라는 관계가 있습니다. $SL_2(\mathbb{C})$를 정하는 식 $\det g = 1$이 이 관계에 대응합니다.
:::

:::counterexample[차수가 짝수이면: $r = z^2 + 1$]
$y = \exp\left(\dfrac{z^2}{2}\right)$은 $y'' = (z^2 + 1)y$를 만족하고 $y' - zy = 0$이므로 $y$와 $y'$은 $\mathbb{C}(z)$ 위에서 대수적으로 독립이 아닙니다. 이때 $\dfrac{y'}{y} = z$는 $K$의 원소라 군의 모든 원소가 $y$에 해당하는 직선을 자신으로 보냅니다. [[quadratic-potentials-with-liouvillian-solutions|계수가 이차식일 때의 리우빌 해]]의 $c = 1$인 경우입니다.
:::

:::counterexample[자리스키 닫힌 부분군이 아니면 (1)이 틀린다]
$GL_1(\mathbb{C}) = \mathbb{C}^{\times}$의 부분군 $\{2^k : k \in \mathbb{Z}\}$는 닫힌 행렬군이고 무한하지만 이산이므로 리 대수가 $\{0\}$입니다. 원 $\{z \in \mathbb{C} : |z| = 1\}$도 닫힌 행렬군이고, 그 리 대수는 순허수 전체라서 $\mathbb{C}$ 위의 부분공간이 아닙니다. 둘 다 $\mathbb{C}^{\times}$와 다른 무한집합이므로 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 (5)의 (v)에 의해 자리스키 닫힌 부분집합이 아닙니다.
:::

## 확인 질문

:::check[$0$ 아닌 해 $y$에 대하여 $y$ 자신은 $\mathbb{C}(z)$ 위에서 대수적일 수 있는가?]
없습니다. 대수적이면 $y$만 들어 있는 $0$이 아닌 관계식이 있고, 그것은 $y$와 $y'$의 관계식이기도 하므로 (3)에 어긋납니다.
:::

:::check[$\Gamma_F$는 기본해 행렬 $F$를 바꾸면 달라질 수 있는가?]
[[differential-galois-group|미분 갈루아 군]]의 (3)에 의해 $F$를 $Fh$로 바꾸면 군은 $h^{-1}\Gamma_Fh$가 됩니다. $SL_2(\mathbb{C})$는 켤레를 잡아도 그대로이므로 이 방정식에서는 달라지지 않습니다. (2)가 모든 $F$에서 성립하는 것과 맞습니다.
:::
