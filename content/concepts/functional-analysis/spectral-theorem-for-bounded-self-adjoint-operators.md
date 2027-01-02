---
title: 유계 자기수반작용소의 스펙트럼 정리
title_en: The Spectral Theorem for Bounded Self-Adjoint Operators
aliases: [유계 자기수반작용소의 스펙트럼 정리, 스펙트럼 족, 양의 작용소의 단조 수열의 수렴, spectral theorem for bounded self-adjoint operators, spectral family, resolution of the identity, monotone convergence of operators]
kind: theorem
field: functional-analysis
msc: ["47B15", "47A10"]
level: grad
summary: 힐베르트 공간의 유계 자기수반작용소와, 실수마다 직교사영이 하나씩 커지며 정해진 스펙트럼 족이 일대일로 대응한다는 정리. 작용소와 그 연속함수는 사영의 차에 수를 곱해 더한 것으로 작용소 노름에서 근사되고, 스펙트럼과 고윳값은 사영이 변하는 곳과 뛰는 곳으로 읽힌다.
requires: [normed-space, hilbert-space, self-adjoint-operator, spectrum-of-an-operator, orthogonal-decomposition-of-a-hilbert-space, continuous-functional-calculus-for-self-adjoint-operators, orthonormal-basis-of-a-hilbert-space, continuous-on-compact-is-uniformly-continuous, spectrum-of-a-self-adjoint-operator, weierstrass-approximation-theorem, unitary-and-normal-operators, orthonormal-family]
proof: full
sources:
  - ref: thill-normed-star-algebras
    loc: "(19.19) the order completeness (p.68, 증명 pp.68–69)"
    checked: original
    note: "(1)에 해당한다. 출처는 위로 유계인 늘어나는 그물로 적는다. 차의 제곱을 노름과 차의 곱으로 누르는 단계가 (1)의 증명과 같다."
  - ref: thill-normed-star-algebras
    loc: "(35.3) (p.146), (35.5) (p.150), (35.8) (p.151)"
    checked: original
    note: "가환 C*-대수의 작용소들을 곱셈적 범함수의 공간 위의 사영값 측도로 적분하여 적는 정리이다. 이 항목은 자기수반작용소만 다루고 측도 대신 실수마다 사영 하나를 둔다. (35.5)는 정규작용소 하나의 사영값 측도이고, (35.8)은 한 점의 사영이 영이 아닌 것과 그 점이 고윳값인 것이 같다는 것으로 (5)의 (ii)에 해당한다."
  - ref: arcozzi-functional-analysis
    loc: "Theorem 7.8 (p.182), 7.7.2.1절 (p.219), Theorem 7.16 (p.220), 7.9.1절의 (vii) (pp.229–230)"
    checked: original
    note: "유니터리 작용소의 사영값 측도, 측도의 받침이 스펙트럼이라는 것, 한 점의 측도가 영이 아닌 것이 고윳값이라는 것이다. 뒤의 둘이 (5)에 해당한다. 7.7.2.1절은 함수를 곱하는 작용소의 사영값 측도를 구하고, '유리수를 고윳값으로 갖는 작용소'에서 E_t 를 구하는 것과 겹친다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7.0.7 (iv), (v) (p.31)"
    checked: original
    note: "선택 공리 없이 힐베르트 공간의 자기수반작용소에 스펙트럼 사영이 있고 유계로 늘어나는 양의 작용소의 그물이 점마다 수렴한다고 증명 없이 적는다. (2)와 (1)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고 $H \ne \{0_H\}$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. 자기수반은 [[self-adjoint-operator|자기수반작용소]], 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]], 직교사영은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. 양의 작용소, $A \le B$, 자기수반작용소 $T$에 연속함수를 대입한 $f(T)$는 [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]의 것이다. $f$가 $\operatorname{Sp}(T)$보다 넓은 집합에서 정해져 있으면 $f(T)$는 $\operatorname{Sp}(T)$로 제한한 것을 대입한 것이다.

**스펙트럼 족.** 실수 $t$마다 $H$의 닫힌 부분공간으로의 직교사영 $E_t \in \mathscr{L}(H)$가 정해져 있고 다음 세 조건이 성립할 때 $(E_t)_{t \in \mathbb{R}}$를 $H$의 **스펙트럼 족**(spectral family)이라 한다.

- (가) $s \le t$이면 $E_sE_t = E_tE_s = E_s$이다.
- (나) 모든 $t \in \mathbb{R}$와 $x \in H$에서 $n$이 커질 때 $E_{t + 1/n}x$는 $E_tx$로 수렴한다.
- (다) $a \le b$인 실수 $a$, $b$가 있어 $t < a$이면 $E_t = o$이고 $t \ge b$이면 $E_t = i_H$이다.

**분할에서의 합.** $(E_t)$가 스펙트럼 족이고 실수 $t_0 < t_1 < \cdots < t_n$이 $E_{t_0} = o$, $E_{t_n} = i_H$를 만족할 때, 이 점들을 $(E_t)$에 **맞는 분할**이라 하고 $D_j = E_{t_j} - E_{t_{j-1}}$로 쓴다($1 \le j \le n$).

다음이 성립한다.

1. (단조인 수열) $A_n \in \mathscr{L}(H)$가 모두 양의 작용소이고 모든 $n$에서 $A_{n+1} \le A_n$이라 하자. 그러면 모든 $x \in H$에서 $A_nx$가 $Ax$로 수렴하는 양의 작용소 $A$가 정확히 하나 있고, 모든 $n$에서 $A \le A_n$이다.
2. (**스펙트럼 정리**: 스펙트럼 족의 존재) $T \in \mathscr{L}(H)$가 자기수반이라 하자. 실수 $t$와 자연수 $n$에 대하여 $f_{t,n} : \mathbb{R} \to \mathbb{R}$를 $\lambda \le t$에서 $1$, $\lambda \ge t + \frac{1}{n}$에서 $0$이고 그 사이에서는 $1 - n(\lambda - t)$인 함수라 하자. 모든 $x$에서 $f_{t,n}(T)x$가 $E_tx$로 수렴하는 $E_t \in \mathscr{L}(H)$가 있고 다음이 성립한다.
   - (i) $(E_t)$는 스펙트럼 족이다. $t < \min \operatorname{Sp}(T)$이면 $E_t = o$이고 $t \ge \max \operatorname{Sp}(T)$이면 $E_t = i_H$이다.
   - (ii) $T$와 교환하는 모든 $R \in \mathscr{L}(H)$는 모든 $E_t$와 교환한다.
   - (iii) 모든 $t$에서 $TE_t \le tE_t$이고 $T(i_H - E_t) \ge t(i_H - E_t)$이다.

   이것을 **$T$의 스펙트럼 족**이라 한다.
3. (합으로의 근사) $(E_t)$가 $T$의 스펙트럼 족이고 $t_0 < \cdots < t_n$이 $t_0 < \min \operatorname{Sp}(T)$이고 $t_n \ge \max \operatorname{Sp}(T)$인 분할이며, $f : [t_0, t_n] \to \mathbb{K}$가 연속이라 하자. 실수 $\omega \ge 0$이 있어 모든 $j$와 $s, t \in [t_{j-1}, t_j]$에서 $|f(s) - f(t)| \le \omega$이고, $c_j \in [t_{j-1}, t_j]$이면
   $$
   \Bigl\lVert f(T) - \sum_{j=1}^{n} f(c_j)\,D_j \Bigr\rVert_{\mathrm{op}} \le \omega
   $$
   이다. 특히 $\bigl\lVert T - \sum_{j=1}^{n} c_jD_j \bigr\rVert_{\mathrm{op}} \le \max_j (t_j - t_{j-1})$이다.
4. (일대일 대응) $(F_t)$가 $H$의 스펙트럼 족이면, $(F_t)$가 $T$의 스펙트럼 족인 자기수반작용소 $T \in \mathscr{L}(H)$가 정확히 하나 있다.
5. (스펙트럼과 고윳값) $(E_t)$가 $T$의 스펙트럼 족이고 $\lambda \in \mathbb{R}$라 하자.
   - (i) $\lambda \notin \operatorname{Sp}(T)$인 것은 정확히 $E_{\lambda - \delta} = E_{\lambda + \delta}$인 양의 실수 $\delta$가 있을 때이다.
   - (ii) 모든 $x$에서 $E_{\lambda - 1/n}x$가 $E_{\lambda-}x$로 수렴하는 직교사영 $E_{\lambda-}$가 있고, $E_\lambda - E_{\lambda-}$는 $\operatorname{Ker}(T - \lambda i_H)$로의 직교사영이다. 따라서 $\lambda$가 $T$의 고윳값인 것은 정확히 $E_{\lambda-} \ne E_\lambda$일 때이다.
6. (고유벡터로 된 기저가 있는 경우) $C$가 $H$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이고 $u \in C$마다 $Tu = \lambda(u)u$라 하자. 그러면 모든 $t \in \mathbb{R}$와 $x \in H$에서 $E_tx$는 $\lambda(u) \le t$인 $u \in C$에 대한 $\langle x, u \rangle\, u$의 순서 없는 합이다.
:::

:::english
Let $H \ne \{0_H\}$ be a Hilbert space over $\mathbb{K}$. Positive operators, the order $A \le B$ and $f(T)$ for a self-adjoint $T$ are as in the entry on the continuous functional calculus; when $f$ is defined on a set larger than $\operatorname{Sp}(T)$, its restriction is used.

**Spectral family.** A family $(E_t)_{t \in \mathbb{R}}$ of orthogonal projections is a spectral family when (a) $E_sE_t = E_tE_s = E_s$ for $s \le t$; (b) $E_{t+1/n}x \to E_tx$ for all $t$ and $x$; (c) there are $a \le b$ with $E_t = o$ for $t < a$ and $E_t = i_H$ for $t \ge b$. A partition $t_0 < \cdots < t_n$ fits $(E_t)$ when $E_{t_0} = o$ and $E_{t_n} = i_H$; put $D_j = E_{t_j} - E_{t_{j-1}}$.

1. (Monotone sequences) If the $A_n$ are positive and $A_{n+1} \le A_n$, there is exactly one positive $A$ with $A_nx \to Ax$ for all $x$, and $A \le A_n$.
2. (Spectral theorem: existence) Let $T$ be self-adjoint and let $f_{t,n}$ equal $1$ up to $t$, $0$ from $t + \frac{1}{n}$ on, and $1 - n(\lambda - t)$ in between. Then $f_{t,n}(T)x$ converges to $E_tx$ for an operator $E_t$, and (i) $(E_t)$ is a spectral family with $E_t = o$ for $t < \min \operatorname{Sp}(T)$ and $E_t = i_H$ for $t \ge \max \operatorname{Sp}(T)$; (ii) operators commuting with $T$ commute with every $E_t$; (iii) $TE_t \le tE_t$ and $T(i_H - E_t) \ge t(i_H - E_t)$. It is called the spectral family of $T$.
3. (Approximation by sums) Let $t_0 < \min \operatorname{Sp}(T)$, $t_n \ge \max \operatorname{Sp}(T)$ and let $f : [t_0, t_n] \to \mathbb{K}$ be continuous, varying by at most $\omega$ on each $[t_{j-1}, t_j]$. For $c_j \in [t_{j-1}, t_j]$ we have $\lVert f(T) - \sum_j f(c_j)D_j \rVert_{\mathrm{op}} \le \omega$; in particular $\lVert T - \sum_j c_jD_j \rVert_{\mathrm{op}} \le \max_j (t_j - t_{j-1})$.
4. (Bijective correspondence) Every spectral family of $H$ is the spectral family of exactly one self-adjoint $T \in \mathscr{L}(H)$.
5. (Spectrum and eigenvalues) (i) A real $\lambda$ lies outside $\operatorname{Sp}(T)$ exactly when $E_{\lambda - \delta} = E_{\lambda + \delta}$ for some $\delta > 0$. (ii) There is an orthogonal projection $E_{\lambda-}$ with $E_{\lambda - 1/n}x \to E_{\lambda-}x$, and $E_\lambda - E_{\lambda-}$ is the orthogonal projection onto $\operatorname{Ker}(T - \lambda i_H)$. Hence $\lambda$ is an eigenvalue exactly when $E_{\lambda-} \ne E_\lambda$.
6. (A basis of eigenvectors) If $C$ is an orthonormal basis with $Tu = \lambda(u)u$ for $u \in C$, then $E_tx$ is the unordered sum of $\langle x, u \rangle\, u$ over the $u \in C$ with $\lambda(u) \le t$.
:::

## 직관

콤팩트 자기수반작용소는 고유공간으로의 사영에 고윳값을 곱해 더한 것입니다. 콤팩트가 아니면 고윳값이 하나도 없을 수 있어 이렇게 쓸 수 없습니다. 그러나 고윳값이 정확히 $\lambda$인 벡터를 찾는 대신 "$T$가 $t$ 이하의 수처럼 행동하는 벡터"를 모두 모으는 것은 늘 할 수 있습니다. 그 벡터들이 이루는 공간으로의 사영이 $E_t$입니다.

$t$를 키우면 공간은 줄지 않고, 스펙트럼의 끝을 지나면 전체가 됩니다. 두 시각 $s < t$ 사이에 새로 들어온 벡터에서 $T$는 $s$와 $t$ 사이의 수를 곱하는 것과 가깝습니다. 그래서 구간을 잘게 나누어 $c_j(E_{t_j} - E_{t_{j-1}})$를 더하면 $T$에 작용소 노름으로 가까워집니다. 확률변수의 분포함수가 값의 누적으로 분포를 적는 것과 같은 방식입니다.

공간이 한꺼번에 커지는 곳이 고윳값이고, 조금씩이라도 커지는 곳 전체가 스펙트럼입니다.

$E_t$를 만들려면 $t$까지 $1$이고 그 뒤로 $0$인 함수를 $T$에 대입하고 싶은데, 이 함수는 연속이 아닐 수 있습니다. 그래서 위에서 내려오는 연속함수들을 대입하고 극한을 취합니다.

## 증명

:::idea
줄어드는 양의 작용소의 열은 점마다 수렴한다. $f_{t,n}$을 대입한 작용소의 극한이 사영이라는 것은 $f_{t,2n} \le f_{t,n}^2 \le f_{t,n}$에서 나온다. 나머지는 모두 함수의 부등식을 작용소의 부등식으로 옮긴 다음 극한을 취해 얻는다.
:::

:::hint
(1)에서 $n < k$이고 $B = A_n - A_k$이면 $\lVert Bx \rVert^2 \le \lVert B \rVert_{\mathrm{op}} \langle Bx, x \rangle$이다.
:::

:::hint
(3)은 $D_j$의 상에서 $f(T)$가 $f(c_j)$를 곱하는 것과 $\omega$ 안에서 같다는 것으로 바꾸라. $|f - f(c_j)|^2$을 대입한 작용소를 보면 된다.
:::

:::proof
작용소의 열 $(B_n)$과 $B$에 대하여 모든 $x$에서 $B_nx$가 $Bx$로 수렴하면 $B_n$이 $B$로 **점마다 수렴한다**고 하자. $B_n$의 노름이 유계이고 $B_n$이 $B$로, $C_n$이 $C$로 점마다 수렴하면 $\lVert B_nC_nx - BCx \rVert \le \lVert B_n \rVert_{\mathrm{op}}\lVert C_nx - Cx \rVert + \lVert B_nCx - BCx \rVert$이므로 $B_nC_n$은 $BC$로 점마다 수렴한다. 자기수반작용소의 부등식은 점마다의 극한에서도 유지된다.

**(1).** $n < k$이고 $B = A_n - A_k$라 하자. $o \le B \le A_1$이므로 자기수반작용소의 (4)에 의해 $\lVert B \rVert_{\mathrm{op}} \le \lVert A_1 \rVert_{\mathrm{op}}$이고, 같은 항목의 (6)에 의해
$$
\begin{aligned}
&\lVert A_nx - A_kx \rVert^2 \\
&\quad \le \lVert A_1 \rVert_{\mathrm{op}} \bigl(\langle A_nx, x \rangle - \langle A_kx, x \rangle\bigr)
\end{aligned}
$$
이다. 실수열 $(\langle A_nx, x \rangle)$은 줄어들고 $0$ 이상이므로 수렴한다. 따라서 $(A_nx)$는 코시 수열이고 수렴한다. 극한을 $Ax$라 하면 $A$는 선형이고 $\lVert Ax \rVert \le \lVert A_1 \rVert_{\mathrm{op}}\lVert x \rVert$이며, $\langle A_nx, y \rangle = \langle x, A_ny \rangle$와 $0 \le \langle A_kx, x \rangle \le \langle A_nx, x \rangle$의 극한에서 자기수반이고 $o \le A \le A_n$이다.

**(2).** $K = \operatorname{Sp}(T)$라 하고 $t$를 정해 $f_n = f_{t,n}$으로 쓴다. $f_{n+1} \le f_n$이고 $f_n \ge 0$이므로 자기수반작용소의 연속 함수 계산의 (3)과 (1)에 의해 $f_n(T)$는 양의 작용소 $E_t$로 점마다 수렴한다. $0 \le f_n \le 1$이므로 $\lVert f_n(T) \rVert_{\mathrm{op}} \le 1$이다.

$f_{2n} \le f_n^2 \le f_n$이다. 오른쪽은 $0 \le f_n \le 1$에서 나온다. 왼쪽은 $0 < u = \lambda - t < \frac{1}{2n}$일 때만 보면 되고, 이때 $1 - 2nu \le (1 - nu)^2$이다. 작용소로 옮겨 극한을 취하면 $E_t \le E_t^2 \le E_t$이므로 $E_t^2 = E_t$이고, 자기수반작용소의 (8)에 의해 $E_t$는 직교사영이다.

(ii) $R$가 $T$와 교환하면 $f_n(T)$와 교환하고 극한 $E_t$와도 교환한다.

(i) $s < t$이고 $\frac{1}{n} < t - s$이면 $f_{s,n}f_{t,n} = f_{s,n}$이므로 극한에서 $E_sE_t = E_s$이고, (ii)에 의해 $E_tE_s = E_s$이다. $s = t$이면 $E_t^2 = E_t$이다. $t < \min K$이면 $\frac{1}{n} < \min K - t$일 때 $f_{t,n}$은 $K$에서 $0$이므로 $E_t = o$이다. $t \ge \max K$이면 $f_{t,n}$은 $K$에서 $1$이므로 $E_t = i_H$이다. 이제 (나)를 보인다. $n$을 정하고 $k > n$이라 하자. $f_{t + 1/(2k),\,2k}$는 $t + \frac{1}{k}$부터 $0$이고 그 앞에서 $f_{t,n} \ge 1 - \frac{n}{k}$이므로
$$
\Bigl(1 - \frac{n}{k}\Bigr) f_{t + 1/(2k),\,2k} \le f_{t,n}
$$
이다. $E_{t + 1/(2k)} \le f_{t + 1/(2k),\,2k}(T)$이므로 $\bigl(1 - \frac{n}{k}\bigr)E_{t + 1/(2k)} \le f_{t,n}(T)$이다. $x \in H$라 하자. $\langle E_{t+1/j}x, x \rangle$은 $j$가 커지면 줄어들고 $\langle E_tx, x \rangle$ 이상이므로 극한 $g$가 있다. 위의 부등식에서 $k$를 크게 하면 $g \le \langle f_{t,n}(T)x, x \rangle$이고, $n$을 크게 하면 $g \le \langle E_tx, x \rangle$이다. $E_{t+1/j} - E_t$는 직교사영이므로 $\lVert E_{t+1/j}x - E_tx \rVert^2 = \langle (E_{t+1/j} - E_t)x, x \rangle$이고, 이것은 $0$으로 간다.

(iii) 모든 $\lambda$에서 $(\lambda - t)f_{t,n}(\lambda) \le \frac{1}{n}$이고 $(\lambda - t)(1 - f_{t,n}(\lambda)) \ge 0$이다. $T$를 대입하고 극한을 취하면 된다.

**(3).** 분할의 구간 하나를 $[a, b]$라 하고 $D = E_b - E_a$, $c \in [a, b]$라 하자. 모든 $x$에서
$$
\lVert (f(T) - f(c)i_H)Dx \rVert \le \omega \lVert Dx \rVert
$$
임을 보인다. $f$의 정의역 $J = [t_0, t_n]$은 $K$를 포함한다. $h = |f - f(c)|^2$은 $J$에서 연속이고 $[a, b]$에서 $\omega^2$ 이하이다. $\eta > 0$이라 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 $J$에서 $h$가 고르게 연속이므로 큰 $n$에서 $h$는 $J \cap [a, b + \frac{1}{n}]$에서 $\omega^2 + \eta$ 이하이다. $f_{b,n} - f_{a,n}$은 음이 아니고 $[a, b + \frac{1}{n}]$ 밖에서 $0$이므로 $J$에서 $h\,(f_{b,n} - f_{a,n}) \le (\omega^2 + \eta)(f_{b,n} - f_{a,n})$이다. $T$를 대입하고 $n$을 크게 한 뒤 $\eta$를 $0$으로 보내면 $h(T)D \le \omega^2D$이다. $D$는 직교사영이고 $h(T)$와 교환하므로
$$
\begin{aligned}
&\lVert (f(T) - f(c)i_H)Dx \rVert^2 \\
&\quad = \langle h(T)Dx, Dx \rangle \\
&\quad = \langle h(T)Dx, x \rangle \le \omega^2 \lVert Dx \rVert^2
\end{aligned}
$$
이다.

(가)에 의해 $i \ne j$이면 $D_iD_j = o$이고, $\sum_j D_j = E_{t_n} - E_{t_0} = i_H$이다. $D_j$는 $f(T)$와 교환하므로 벡터 $(f(T) - f(c_j)i_H)D_jx$는 $D_j$의 상에 들고 서로 직교한다. 따라서
$$
\begin{aligned}
&\Bigl\lVert f(T)x - \sum_j f(c_j)D_jx \Bigr\rVert^2 \\
&\quad = \sum_j \lVert (f(T) - f(c_j)i_H)D_jx \rVert^2 \\
&\quad \le \omega^2 \sum_j \lVert D_jx \rVert^2 = \omega^2\lVert x \rVert^2
\end{aligned}
$$
이다. 마지막 문장은 $f(\lambda) = \lambda$인 경우이다.

**(4).** 하나뿐이라는 것은 (3)의 마지막 문장에서 나온다. 존재를 보인다. $a \le b$를 (다)의 실수라 하자. 이 증명에서 분할은 모두 $t_0 = a - 1$에서 시작해 $t_n = b + 1$에서 끝나게 잡는다. 그런 분할은 $(F_t)$에 맞는다. 분할 $P$의 점이 $t_0, \dots, t_n$이고 $D_j = F_{t_j} - F_{t_{j-1}}$일 때 $S_P = \sum_j t_jD_j$라 하자. $g : [a - 1, b + 1] \to \mathbb{R}$이면 $S_P(g) = \sum_j g(t_j)D_j$로 쓴다.

$P$에 점을 더해 $P'$을 만들면, $S_{P'}(g) - S_P(g)$는 $P'$의 차들에 계수 $g(t'_i) - g(t_j)$를 곱한 합이고, 여기서 $t'_i$와 $t_j$는 $P$의 같은 닫힌 구간에 든다. 그래서 $g$가 연속이면 이 차의 노름은 $P$의 구간에서 $g$가 변하는 폭의 최댓값 이하이다. 두 분할은 점을 합친 분할과 견줄 수 있다. 구간 길이가 모두 $\frac{2 + b - a}{n}$인 분할을 $P_n$이라 하면 $(S_{P_n}(g))$는 코시 수열이고, 극한을 $S(g)$라 하면 모든 분할 $P$에서 $\lVert S(g) - S_P(g) \rVert_{\mathrm{op}}$는 $P$의 구간에서 $g$가 변하는 폭의 최댓값 이하이다. 특히 $g(\lambda) = \lambda$일 때의 극한 $T$는 자기수반이다.

$\langle S_Px, x \rangle = \sum_j t_j\lVert D_jx \rVert^2$은 $(a - 1)\lVert x \rVert^2$과 $(b + 1)\lVert x \rVert^2$ 사이에 있으므로 $T$도 그렇고, [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (5)에 의해 $\operatorname{Sp}(T) \subseteq [a - 1, b + 1]$이다. 실계수 다항식 $p$에서 $p(S_P) = S_P(p)$이므로 극한에서 $p(T) = S(p)$이다. 연속함수 $g$를 $[a - 1, b + 1]$에서 다항식으로 고르게 근사하면([[weierstrass-approximation-theorem|바이어슈트라스 근사정리]]의 (1)) $\lVert S_P(g) \rVert_{\mathrm{op}} \le \lVert g \rVert_\infty$이므로 $g(T) = S(g)$이다.

$(E_t)$를 $T$의 스펙트럼 족이라 하자. $a - 1 \le t < b + 1$이라 하고 $t + \frac{1}{n} \le b + 1$인 $n$을 잡는다. $t$와 $t + \frac{1}{n}$을 점으로 갖는 모든 분할 $P$에서, $g = f_{t,n}$은 $t$ 이하인 점에서 $1$이고 $t + \frac{1}{n}$ 이상인 점에서 $0$이므로
$$
F_t \le S_P(f_{t,n}) \le F_{t + 1/n}
$$
이다. 구간을 잘게 하면 $F_t \le f_{t,n}(T) \le F_{t+1/n}$이고, $n$을 크게 하면 (나)에 의해 $F_t \le E_t \le F_t$이다. 따라서 $F_t = E_t$이다. $t < a - 1$이면 $F_t = o$이고 $E_t \le E_{a-1} = F_{a-1} = o$이다. $t \ge b + 1$이면 $F_t = i_H$이고 $E_t \ge E_b = F_b = i_H$이므로 $E_t = i_H$이다.

**(5).** (i) $\lambda \notin K$이면 $K$가 닫혀 있으므로 $\lambda - 2\delta$와 $\lambda + 2\delta$ 사이에 $K$의 점이 없는 $\delta > 0$이 있다. $\frac{1}{n} < \delta$이면 $f_{\lambda - \delta, n}$과 $f_{\lambda + \delta, n}$은 $K$에서 같으므로 $E_{\lambda - \delta} = E_{\lambda + \delta}$이다. 거꾸로 이 등식이 성립한다고 하고 $y = E_{\lambda - \delta}x$, $z = x - y = (i_H - E_{\lambda + \delta})x$라 하자. (2)의 (iii)에 의해 $\langle (\lambda i_H - T)y, y \rangle \ge \delta \lVert y \rVert^2$이고 $\langle (T - \lambda i_H)z, z \rangle \ge \delta \lVert z \rVert^2$이므로 두 벡터를 $T - \lambda i_H$로 보낸 것의 길이는 $\delta\lVert y \rVert$, $\delta\lVert z \rVert$ 이상이다. 그 둘은 직교하므로 $\lVert (T - \lambda i_H)x \rVert \ge \delta \lVert x \rVert$이다. [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (8)에 의해 $\lambda \notin K$이다.

(ii) $i_H - E_{\lambda - 1/n}$은 줄어드는 양의 작용소의 열이므로 (1)에 의해 점마다 수렴한다. 따라서 $E_{\lambda - 1/n}$도 자기수반작용소 $E_{\lambda-}$로 점마다 수렴하고, $E_{\lambda-}^2 = E_{\lambda-}$이며 $E_{\lambda-}E_\lambda = E_\lambda E_{\lambda-} = E_{\lambda-}$이다. 그래서 $E_{\lambda-}$와 $Q = E_\lambda - E_{\lambda-}$는 직교사영이다.

$Qx = x$라 하자. $E_\lambda x = x$이고 $E_{\lambda-}x = 0_H$이며, $E_{\lambda - 1/n}x = E_{\lambda - 1/n}E_{\lambda-}x = 0_H$이다. (2)의 (iii)에 의해 모든 $n$에서 $(\lambda - \frac{1}{n})\lVert x \rVert^2 \le \langle Tx, x \rangle \le \lambda \lVert x \rVert^2$이므로 $\langle Tx, x \rangle = \lambda\lVert x \rVert^2$이다. $A = (\lambda i_H - T)E_\lambda$는 양의 작용소이고 $\langle Ax, x \rangle = 0$이므로 자기수반작용소의 (6)에 의해 $Ax = 0_H$, 곧 $Tx = \lambda x$이다. 거꾸로 $Tx = \lambda x$, $x \ne 0_H$이면 $f_{t,n}(T)x = f_{t,n}(\lambda)x$이다. $t = \lambda$이면 이것은 $x$이고, $t < \lambda$이면 $n$이 클 때 $0_H$이다. 그래서 $E_\lambda x = x$, $E_{\lambda-}x = 0_H$이고 $Qx = x$이다.

**(6).** $u \in C$이면 $f_{t,n}(T)u = f_{t,n}(\lambda(u))u$이므로 $\lambda(u) \le t$이면 $E_tu = u$이고 $\lambda(u) > t$이면 $E_tu = 0_H$이다. 정규직교 기저의 (6)에 의해 $E_tx = \sum_{u \in C} \langle x, u \rangle E_tu$이고, $0_H$인 항은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (1)의 (iii)에 의해 뺄 수 있다.
:::

## 예시와 반례

:::example[행렬의 스펙트럼 족]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_2, x_1)$의 고윳값은 $-1$과 $1$입니다. $t < -1$이면 $E_t = o$이고, $-1 \le t < 1$이면 $E_t(x_1, x_2) = \frac{1}{2}(x_1 - x_2, x_2 - x_1)$이고, $t \ge 1$이면 $E_t = i$입니다. 두 번 뛰고, 뛴 크기가 두 고유공간으로의 사영입니다.
:::

:::example[유리수를 고윳값으로 갖는 작용소]
$a : \mathbb{N} \to [0, 1]$의 값 전체가 $[0, 1]$의 유리수 전체라 합시다. $\ell^2(\mathbb{N})$의 $T = \mathsf{M}_a$에서 $E_tx$는 $a(n) \le t$인 $n$에서 $x(n)$이고 나머지에서 $0$인 함수입니다. $E_t$는 $[0, 1]$의 유리수마다 뛰고, 무리수 $\lambda \in [0, 1]$에서는 $E_{\lambda-} = E_\lambda$이지만 $\lambda$의 어떤 둘레에서도 일정하지 않습니다. 그래서 $[0, 1]$의 무리수는 고윳값이 아닌 스펙트럼의 점입니다.
:::

:::counterexample[작용소 노름으로는 오른쪽 연속이 아니다]
앞의 예에서 $0 \le t < 1$이면 $t$와 $t + \frac{1}{n}$ 사이에 유리수가 있으므로 $E_{t+1/n} - E_t$는 영이 아닌 직교사영이고 작용소 노름은 $1$입니다. (나)의 수렴은 벡터마다의 수렴이고 작용소 노름의 수렴이 아닙니다.
:::

:::counterexample[점마다의 극한에서 스펙트럼이 사라진다]
$\ell^2(\mathbb{N})$에서 $A_n$이 첫 $n$개의 좌표를 $0$으로 바꾸는 직교사영이라 합시다. $A_n$은 줄어들고 $o$로 점마다 수렴하지만 $1$은 모든 $A_n$의 스펙트럼에 듭니다. (1)의 극한은 작용소 노름의 극한이 아니어서 이런 일이 생깁니다.
:::

## 확인 질문

:::check[$T = ci_H$($c$는 실수)의 스펙트럼 족은 무엇인가?]
$t < c$이면 $o$, $t \ge c$이면 $i_H$입니다. $c$에서 한 번 뜁니다.
:::

:::check[$T$의 스펙트럼 족이 유한 개의 작용소로만 되어 있으면 $T$는 어떤 작용소인가?]
$t$가 커질 때 바뀌는 곳이 유한 개 $\lambda_1 < \cdots < \lambda_r$이고, 거기서의 차 $D_j$는 고유공간으로의 사영입니다. $T = \sum_j \lambda_jD_j$이고 스펙트럼은 $\{\lambda_1, \dots, \lambda_r\}$입니다.
:::
