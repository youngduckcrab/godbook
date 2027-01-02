---
title: 레일리–리츠 방법
title_en: The Rayleigh–Ritz Method
aliases: [변분 방법, 시험함수의 방법, 리츠 방법, Rayleigh-Ritz method, variational method, trial functions]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "65N25", "81Q05", "49R05"]
level: grad
summary: 시험함수 몇 개를 골라 작은 행렬의 고윳값을 계산하는 것만으로 슈뢰딩거 방정식의 에너지 준위를 위에서 누르는 방법을 다룬다. 시험함수를 늘리면 참값에 내려가 닿는다는 것과, 에너지의 오차가 함수의 오차의 제곱이라는 것을 증명하고 수소 원자와 비조화진동자에 쓴다.
requires: [bound-states-by-the-birman-schwinger-method, eigenvalues-of-a-compactly-embedded-form, compact-operator, rellich-theorem, multiplication-by-unbounded-functions-in-l2, spectral-theorem-for-hermitian-and-unitary, hydrogen-atom-energy-levels]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 9 (pp.51–54), 식 (9.1)–(9.3)"
    checked: original
    note: "출처는 콤팩트하게 들어가는 형식에서 레일리 원리 (9.1)을 증명하고, 푸앵카레의 최소최대 원리 (9.2)는 j = 2 일 때만 증명하고 더 큰 j 는 독자에게 맡긴다(p.52–53). 아무 부분공간에서나 위쪽 한계를 얻는다는 것은 p.52 의 Remark 에 있다. 이 항목의 (2)–(4)의 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[40.2] The variational scheme (p.194)"
    checked: original
    note: "출처는 매개변수가 든 시험함수를 넣고 에너지를 최소로 하는 방법을 소개하며, 가우스 함수를 쓰면 조화진동자에서는 정확한 값이 나오고 비조화진동자에서도 좋은 어림이 된다고 적는다. 예시 '비조화진동자 $\\frac12x^2 + x^4$'은 이 말과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 힐베르트 공간이고 노름은 $\lVert \cdot \rVert$이다. $X \ne \{0\}$은 $H$의 부분공간이며 자신의 노름 $\lVert \cdot \rVert_X$를 갖고, $C$가 있어 $\lVert u \rVert \le C\lVert u \rVert_X$이다. $a : X \times X \to \mathbb{C}$는 첫째 자리에 대하여 선형이고 $a(v, u) = \overline{a(u, v)}$이며 $|a(u, v)| \le C\lVert u \rVert_X\lVert v \rVert_X$이고, 실수 $c_0$이 있어 모든 $u \in X$에서 $a(u, u) \ge -c_0\lVert u \rVert^2$이라 하자. $\dim X \ge k$인 자연수 $k$마다
$$
\mu_k = \inf_{\dim F = k}\ \max_{\substack{u \in F \\ \lVert u \rVert = 1}}a(u, u)
$$
로 두고 $a$의 $k$번째 **최소최대값**이라 한다. $F$는 $X$의 $k$차원 부분공간에 걸친다. $\mu_1 \le \mu_2 \le \cdots$이다. 이것이 언제 에너지 준위인지는 (4)에 있다.

**레일리–리츠 방법**은 $\mu_1, \mu_2, \dots$를 위에서 어림하는 다음 절차이다.

- **쓸 수 있는 때.** 에너지의 형식 $a$를 시험함수에서 계산할 수 있고, 아래쪽의 준위 몇 개가 필요할 때. 차원과 퍼텐셜의 모양을 가리지 않는다. 시험함수는 $X$에만 들면 되고 두 번 미분가능하지 않아도 된다.
- **첫째 단계.** 일차독립인 시험함수 $\varphi_1, \dots, \varphi_d \in X$를 고르고 $F$를 그 생성이라 한다. 참된 해와 같은 대칭, 같은 경계값, 비슷한 감쇠를 갖게 고른다.
- **둘째 단계.** $d \times d$ 행렬 $K_{ij} = a(\varphi_j, \varphi_i)$와 $M_{ij} = \langle \varphi_j, \varphi_i \rangle$를 계산한다.
- **셋째 단계.** $K\mathbf{c} = \lambda M\mathbf{c}$인 $0$ 아닌 $\mathbf{c} \in \mathbb{C}^d$가 있는 $\lambda$를 모두 구해 $\lambda_1^F \le \dots \le \lambda_d^F$로 늘어놓는다. $\lambda_k^F$가 $\mu_k$의 어림이다.
- **넷째 단계.** 시험함수에 매개변수가 있으면 $\lambda_k^F$가 가장 작아지게 정하거나, 시험함수를 더 넣어 값이 내려가는 것을 본다.
- **안 되는 때.** 이 방법은 위쪽 한계만 준다. 아래쪽 한계와 참값까지의 거리는 다른 방법으로 얻어야 한다. $X$에 들지 않는 함수를 시험함수로 쓰면 결과가 참값보다 작을 수 있다. 참된 함수에 있는 뾰족한 점을 시험함수가 흉내 내지 못하면 $d$를 늘려도 느리게 좋아진다.

다음이 성립한다.

1. (**언제나 위쪽 한계**) 셋째 단계의 $\lambda$는 중복도까지 세어 실수 $d$개이다. $1 \le k \le d$이면 $\mu_k \le \lambda_k^F$이고, $F \subseteq F' \subseteq X$이고 $F'$도 유한차원이면 $\lambda_k^{F'} \le \lambda_k^F$이다.
2. (**수렴**) $X$의 유한차원 부분공간의 열 $F_1 \subseteq F_2 \subseteq \cdots$의 합집합이 $X$에서 $\lVert \cdot \rVert_X$에 대하여 조밀하면, $\dim X \ge k$인 모든 $k$에서 $m \to \infty$일 때 $\lambda_k^{F_m} \to \mu_k$이다.
3. (**오차는 제곱으로 준다**) $E$가 실수이고 $e \in X$가 모든 $v \in X$에서 $a(e, v) = E\langle e, v \rangle$라 하자.
   - (i) 모든 $\varphi \in X$에서
     $$
     \begin{aligned}
     &a(\varphi, \varphi) - E\lVert \varphi \rVert^2 \\
     &\ = a(\varphi - e, \varphi - e) \\
     &\qquad - E\lVert \varphi - e \rVert^2
     \end{aligned}
     $$
     이다. $E = \mu_1$이면, $0$이 아닌 모든 $\varphi \in F$에서 $0 \le \lambda_1^F - \mu_1$이고 이것은 위의 값을 $\lVert \varphi \rVert^2$으로 나눈 것 이하이다.
   - (ii) $E = \mu_1 < \mu_2$이고 $\lVert e \rVert = 1$이라 하자. $\lVert \varphi \rVert = 1$인 $\varphi \in X$에서 $\eta = a(\varphi, \varphi)$라 하면
     $$
     \begin{aligned}
     &\lVert \varphi - \langle \varphi, e \rangle e \rVert^2 \\
     &\quad \le \frac{\eta - \mu_1}{\mu_2 - \mu_1}
     \end{aligned}
     $$
     이다.
4. (**준위와의 관계**)
   - (i) (가두는 퍼텐셜) $V : \mathbb{R}^n \to [0, \infty)$가 연속이고 $\lVert x \rVert \to \infty$일 때 $V(x) \to \infty$라 하자. $H = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $X = \{u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C}) : V^{1/2}u \in H\}$, $\lVert u \rVert_X^2 = \lVert u \rVert_{\mathbf{H}^1}^2 + \lVert V^{1/2}u \rVert^2$이고 $\kappa > 0$이며
     $$
     \begin{aligned}
     a(u, v) &= \kappa\sum_{j=1}^{n}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle \\
     &\quad + \langle V^{1/2}u, V^{1/2}v \rangle
     \end{aligned}
     $$
     라 하자. $X \to H$는 콤팩트 작용소이고, 모든 $v \in X$에서 $a(e_k, v) = \mu_k\langle e_k, v \rangle$인 $e_1, e_2, \dots \in X$가 있어 $H$의 정규직교 기저를 이루며, $\mu_k \to \infty$이다. 이 형식의 고윳값은 $\mu_k$뿐이다. 실수 $E$마다 $\mu_k \le E$인 $k$의 수는, 모든 $u \in F$에서 $a(u, u) \le E\lVert u \rVert^2$인 $X$의 부분공간 $F$의 차원의 최댓값이다.
   - (ii) (묶인 상태) $a$가 [[bound-states-by-the-birman-schwinger-method|비르만–슈윙거 방법]]의 형식이고 $X = \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$라 하자. 음의 고윳값이 중복도까지 세어 $k$개 이상이면 $\mu_k$는 작은 것부터 $k$번째 음의 고윳값 $E_k$이다. 따라서 $\lambda_k^F < 0$이면 음의 고윳값이 $k$개 이상이고 $E_k \le \lambda_k^F$이다. $k$개보다 적으면 $\lambda_k^F \ge 0$이다.
:::

:::english
Let $X$ be a subspace of a complex Hilbert space $H$ with its own stronger norm, and $a$ a bounded Hermitian form on $X$, bounded below relative to $\lVert \cdot \rVert$. Put $\mu_k = \inf_{\dim F = k}\max_{u \in F, \lVert u \rVert = 1}a(u, u)$.

**The Rayleigh–Ritz method.** *When it applies:* the energy form can be computed on trial functions and a few lowest levels are wanted. *Steps:* choose independent $\varphi_1, \dots, \varphi_d \in X$ with span $F$; compute $K_{ij} = a(\varphi_j, \varphi_i)$, $M_{ij} = \langle \varphi_j, \varphi_i \rangle$; solve $K\mathbf{c} = \lambda M\mathbf{c}$ for $\lambda_1^F \le \dots \le \lambda_d^F$; optimise parameters or enlarge $F$. *When it fails:* it gives only upper bounds; trial functions outside $X$ may give values that are too low; cusps missed by the trial functions slow the convergence.

1. (**Always an upper bound**) $\mu_k \le \lambda_k^F$, and $\lambda_k^{F'} \le \lambda_k^F$ for $F \subseteq F'$.
2. (**Convergence**) If $F_1 \subseteq F_2 \subseteq \cdots$ has dense union in $X$, then $\lambda_k^{F_m} \to \mu_k$.
3. (**The error is quadratic**) If $a(e, v) = E\langle e, v \rangle$ for all $v$, then $a(\varphi, \varphi) - E\lVert \varphi \rVert^2 = (a - E)(\varphi - e, \varphi - e)$. If $E = \mu_1 < \mu_2$ and $\lVert e \rVert = \lVert \varphi \rVert = 1$, then $\lVert \varphi - \langle \varphi, e \rangle e \rVert^2 \le \frac{a(\varphi, \varphi) - \mu_1}{\mu_2 - \mu_1}$.
4. (**Relation to energy levels**) (i) For continuous $V \ge 0$ on $\mathbb{R}^n$ tending to infinity and $a = \kappa\langle \mathsf{D}u, \mathsf{D}v \rangle + \langle V^{1/2}u, V^{1/2}v \rangle$, the form domain embeds compactly, the $\mu_k \to \infty$ are exactly the eigenvalues, with an orthonormal basis of eigenvectors, and the number of $\mu_k \le E$ is the largest dimension of a subspace on which $a \le E$. (ii) For bounded potentials vanishing at infinity, $\mu_k$ is the $k$-th negative eigenvalue if there are that many; $\lambda_k^F < 0$ implies that there are at least $k$.
:::

## 직관

가장 낮은 준위는 에너지의 최솟값입니다. 모든 함수를 다 넣어 볼 수는 없으므로 몇 개만 넣어 봅니다. 그 가운데 가장 작은 값은 참된 최솟값보다 작을 수 없습니다. 이것이 방법의 전부입니다. 함수를 더 넣으면 값은 내려가기만 합니다.

놀라운 것은 어림이 좋다는 것입니다. 골짜기의 바닥 가까이에서는 조금 비켜서도 높이가 거의 바뀌지 않습니다. 시험함수의 오차를 $10$분의 $1$로 줄이면 에너지의 오차는 $100$분의 $1$쯤으로 줄어듭니다. (3)이 이것을 식으로 말합니다. 뒤집어 말하면, 에너지가 잘 맞는다고 해서 함수도 그만큼 잘 맞는 것은 아닙니다.

둘째 준위부터는 조심할 것이 있습니다. 함수 하나를 넣은 값은 둘째 준위의 한계가 되지 않습니다. 시험함수를 둘 이상 넣고 행렬의 둘째 고윳값을 읽어야 합니다. 대칭이 있으면 사정이 나아집니다. 짝함수와 홀함수를 나누면 가장 낮은 홀함수의 준위는 그 안에서의 첫째 준위이기 때문입니다.

:::figure{name="rayleigh-ritz-method" alt="위 그림은 시험함수의 매개변수 b에 따른 에너지의 곡선으로, b가 1일 때 가장 낮고 어디에서나 참값을 나타내는 점선보다 위에 있다. 점은 b가 0.6인 곳에 있다. 아래 그림에서는 그때의 시험함수가 참된 함수보다 낮고 넓다."}
예시의 비조화진동자 $\frac12x^2 + x^4$입니다. 시험함수는 $e^{-bx^2}$, $x^2e^{-bx^2}$, $x^4e^{-bx^2}$ 가운데 앞의 것부터 정한 수만큼 씁니다. 어느 $b$에서도 어림은 참값보다 작지 않고, 시험함수를 늘리면 올라가지 않습니다(흐린 선은 하나만 쓸 때입니다). 함수의 오차는 노름이 $1$인 어림한 함수 $\varphi$의 $\lVert \varphi - \langle \varphi, e \rangle e \rVert$입니다. 참값과 참된 함수 $e$는 수치로 구했습니다.
:::

## 증명

:::idea
$F$ 위에서 형식을 대각화하면 $\lambda_k^F$는 $F$ 안에서의 최소최대값이다. 작은 공간에서 하한을 잡으면 값은 커진다. (4)의 (i)은 퍼텐셜이 멀리서 커서 에너지가 유계인 함수들이 멀리 달아날 수 없다는 것이다.
:::

:::hint
$F$의 $k$차원 부분공간은 $f_k, \dots, f_d$의 생성과 $0$이 아닌 벡터를 함께 갖는다.
:::

:::hint
콤팩트성은 큰 상자로 제한한 사상으로 작용소 노름에서 어림한다.
:::

:::proof
**1의 증명.** $F$에 $H$의 내적을 주면 $F$의 모든 $\varphi$, $\psi$에서 $\langle T\varphi, \psi \rangle = a(\varphi, \psi)$인 자기수반사상 $T : F \to F$가 있다. $\varphi = \sum_jc_j\varphi_j$라 하면 $K\mathbf{c} = \lambda M\mathbf{c}$는 모든 $i$에서 $a(\varphi, \varphi_i) = \lambda\langle \varphi, \varphi_i \rangle$라는 것, 곧 $T\varphi = \lambda\varphi$라는 것이다. [[spectral-theorem-for-hermitian-and-unitary|자기수반사상의 스펙트럼 정리]]의 (1)에 의해 $F$의 정규직교 기저 $f_1, \dots, f_d$가 있어 $a(f_i, f_j)$는 $i = j$이면 $\lambda_i^F$이고 아니면 $0$이다.

$f_1, \dots, f_k$의 생성에서 $a(u, u)$의 단위벡터에서의 최댓값은 $\lambda_k^F$이다. 거꾸로 $G \subseteq F$가 $k$차원이면 차원을 세어 $f_k, \dots, f_d$의 생성과 공통인 단위벡터가 있고, 거기서 $a(u, u) \ge \lambda_k^F$이다. 따라서
$$
\lambda_k^F = \min_{\substack{G \subseteq F \\ \dim G = k}}\ \max_{\substack{u \in G \\ \lVert u \rVert = 1}}a(u, u)
$$
이다. $G$가 걸치는 범위가 $F$에서 $F'$으로, 다시 $X$로 커지면 하한은 커지지 않는다.

**2의 증명.** $\varepsilon > 0$이라 하자. $\max a(u, u) \le \mu_k + \varepsilon$인 $k$차원 $G$와 그 정규직교 기저 $g_1, \dots, g_k$를 잡는다. 조밀성에 의해 $m$이 크면 $\lVert g_i - g_i^m \rVert_X$가 모두 얼마든지 작은 $g_i^m \in F_m$이 있다. $|\mathbf{c}| = 1$인 $\mathbf{c} \in \mathbb{C}^k$에 대하여 $a\bigl(\sum c_ig_i^m, \sum c_ig_i^m\bigr)$과 $\lVert \sum c_ig_i^m \rVert^2$은 $a\bigl(\sum c_ig_i, \sum c_ig_i\bigr)$와 $1$로 $\mathbf{c}$에 대하여 고르게 수렴한다. 따라서 $m$이 크면 $g_1^m, \dots, g_k^m$은 일차독립이고, 그 생성에서의 최댓값은 $\mu_k + 2\varepsilon$ 이하이다. 곧 $\mu_k \le \lambda_k^{F_m} \le \mu_k + 2\varepsilon$이다.

**3의 증명.** (i) $a(\varphi - e, \varphi - e)$를 펼치고 $a(\varphi, e) = E\langle \varphi, e \rangle$, $a(e, \varphi) = E\langle e, \varphi \rangle$, $a(e, e) = E\lVert e \rVert^2$을 넣는다. 나머지는 $\lambda_1^F \le a(\varphi, \varphi)/\lVert \varphi \rVert^2$과 (1)이다.

(ii) $\varphi = \alpha e + \psi$, $\langle \psi, e \rangle = 0$이라 하자. $a(e, \psi) = 0$이므로 $\eta = |\alpha|^2\mu_1 + a(\psi, \psi)$이고 $|\alpha|^2 + \lVert \psi \rVert^2 = 1$이다. $\psi \ne 0$이면 $e$와 $\psi$의 생성은 $2$차원이고 그 위의 단위벡터에서 $a(u, u)$의 최댓값은 $\mu_1$과 $a(\psi, \psi)/\lVert \psi \rVert^2$ 가운데 큰 것이다. 이것이 $\mu_2 > \mu_1$ 이상이므로 $a(\psi, \psi) \ge \mu_2\lVert \psi \rVert^2$이다. 따라서 $\eta \ge \mu_1 + (\mu_2 - \mu_1)\lVert \psi \rVert^2$이다.

**4의 (i)의 증명.** 실수값의 공간 $X_0 = \{u \in \mathbf{H}^1(\mathbb{R}^n) : V^{1/2}u \in \mathbf{L}^2(\mathbb{R}^n)\}$에서 시작한다. $V^{1/2}$을 곱하는 작용소는 닫혀 있으므로([[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (3)의 (ii)) $u$를 $(u, \mathsf{D}_1u, \dots, \mathsf{D}_nu, V^{1/2}u)$로 보내는 사상의 상은 $\mathbf{L}^2(\mathbb{R}^n)^{n+2}$의 닫힌 부분공간이다. 그러므로 $X_0$은 가분인 힐베르트 공간이다.

포함사상 $\iota : X_0 \to \mathbf{L}^2(\mathbb{R}^n)$이 콤팩트임을 보이자. $R > 0$이고 $Q_R = (-R, R)^n$이라 하자. $u$를 $Q_R$로 제한했다가 밖에서 $0$으로 늘이는 사상 $\iota_R : X_0 \to \mathbf{L}^2(\mathbb{R}^n)$은 [[rellich-theorem|렐리히 정리]]의 (2)의 (i)과 [[compact-operator|콤팩트 작용소]]의 (3)에 의해 콤팩트이다. $b_R$를 $Q_R$ 밖에서의 $V$의 하한이라 하면
$$
\lVert \iota u - \iota_Ru \rVert^2 \le \frac{1}{b_R}\lVert V^{1/2}u \rVert^2
$$
이고 $b_R \to \infty$이므로, $\iota$는 작용소 노름에서 콤팩트 작용소의 극한이다. 콤팩트 작용소의 (5)에 의해 $\iota$는 콤팩트이다.

$\kappa_0 = \min(\kappa, 1)$이라 하면 $a(u, u) + \kappa_0\lVert u \rVert^2 \ge \kappa_0\lVert u \rVert_X^2$이다. 따라서 실수의 형식 $a + \kappa_0\langle \cdot, \cdot \rangle$과 $\iota$는 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 가정을 만족한다. $X_0$은 $C_c^\infty(\mathbb{R}^n)$의 함수가 주는 원소를 품으므로 $\mathbf{L}^2(\mathbb{R}^n)$에서 조밀하고 무한차원이다. 그러므로 고유계 $(e_k)$는 $\mathbf{L}^2(\mathbb{R}^n)$의 정규직교 기저이고, 그 고윳값에서 $\kappa_0$을 뺀 것을 $\lambda_k$라 하면 $\lambda_k \to \infty$이다.

복소수로 돌아가자. $X$의 원소는 $X_0$의 두 원소로 된 실수부와 허수부를 가지므로 $X \to H$도 콤팩트이고, $(e_k)$는 $H$의 정규직교 기저이며 모든 $v \in X$에서 $a(e_k, v) = \lambda_k\langle e_k, v \rangle$이다. 전개를 실수부와 허수부에 쓰면 $a(u, u) = \sum_k\lambda_k|\langle u, e_k \rangle|^2$이다. $e_1, \dots, e_k$의 생성에서 $a(u, u) \le \lambda_k\lVert u \rVert^2$이고, $k$차원인 $F$에는 $e_1, \dots, e_{k-1}$과 직교하는 단위벡터가 있어 거기서 $a(u, u) \ge \lambda_k$이므로 $\mu_k = \lambda_k$이다. $u \ne 0$이 고윳값 $\lambda$의 고유벡터이면 $v = e_k$에서 $\lambda\langle u, e_k \rangle = \lambda_k\langle u, e_k \rangle$이고, $\langle u, e_k \rangle \ne 0$인 $k$가 있으므로 $\lambda = \lambda_k$이다.

$\mu_1, \dots, \mu_N \le E < \mu_{N+1}$이면 $e_1, \dots, e_N$의 생성에서 $a(u, u) \le E\lVert u \rVert^2$이다. $N + 1$차원 이상인 $F$에서는 단위벡터에서의 최댓값이 $\mu_{N+1} > E$ 이상이다.

**4의 (ii)의 증명.** 앞의 말은 비르만–슈윙거 방법의 (5)이다. 음의 고윳값이 $k$개보다 적으면 같은 (5)에 의해 $k$차원인 모든 $F$에서 최댓값이 $0$ 이상이므로 $\mu_k \ge 0$이고 (1)에 의해 $\lambda_k^F \ge 0$이다.
:::

:::remark[결과를 얼마나 믿을 수 있습니까?]
시험함수를 늘려도 값이 더 내려가지 않는다는 것은 참값에 닿았다는 증명이 아닙니다. 늘린 함수들이 모두 같은 결함을 가졌을 수도 있습니다. 참값까지의 거리를 재려면 아래쪽 한계가 필요합니다. 어림한 함수에 해밀토니언을 직접 써서 나머지를 재는 방법이 그 일을 합니다.
:::

## 예시와 반례

:::example[비조화진동자 $\frac12x^2 + x^4$]
시험함수 $e^{-bx^2}$ 하나를 넣으면 에너지의 평균은
$$
\frac b2 + \frac{1}{8b} + \frac{3}{16b^2}
$$
이고 $b = 1$에서 가장 작은 값 $0.8125$를 갖습니다. 수치로 구한 첫째 준위는 약 $0.80377$이므로 오차는 $1.1\%$입니다.

$b = 1$로 두고 $x^ke^{-x^2}$($0 \le k \le 5$)을 모두 넣으면 첫째부터 셋째까지의 준위의 어림은 $0.80461$, $2.74377$, $5.19395$입니다. 수치로 구한 값은 $0.80377$, $2.73789$, $5.17929$입니다. 모두 참값보다 크고, 높은 준위일수록 오차가 큽니다.
:::

:::example[수소 원자에 가우스 함수를 넣기]
$Z = 1$인 [[hydrogen-atom-energy-levels|수소 원자]]에 $e^{-br^2}$을 넣으면 에너지의 평균은
$$
\frac{3b}{2} - 2\sqrt{\frac{2b}{\pi}}
$$
이고, $b = \frac{8}{9\pi}$에서 가장 작은 값 $-\frac{4}{3\pi} \approx -0.4244$를 갖습니다. 참값은 $-\frac12$이고 오차는 $15\%$입니다. 참된 함수 $e^{-r}$은 원점에서 뾰족한데 가우스 함수는 매끄럽고, 멀리서 작아지는 빠르기도 다릅니다. 퍼텐셜이 유계가 아니어서 (4)의 (ii)에 그대로 들지는 않지만, 가장 낮은 에너지에 대한 한계는 수소 원자의 (1)에서 바로 나옵니다.
:::

:::example[기울어진 상자]
$(0, 1)$에서 벽을 넘지 못하고 퍼텐셜이 $10x$인 입자에 $\sin\pi x$와 $\sin2\pi x$를 넣으면 행렬은
$$
\begin{pmatrix} \frac{\pi^2}{2} + 5 & -\frac{160}{9\pi^2} \\ -\frac{160}{9\pi^2} & 2\pi^2 + 5 \end{pmatrix}
$$
이고 고윳값은 $9.7188$과 $24.955$입니다. $\sin\pi x$만 넣으면 $9.9348$입니다. 사인함수를 $60$개까지 넣으면 첫 두 값은 $9.7171$, $24.803$입니다.
:::

:::counterexample[경계에서 $0$이 아닌 함수를 넣으면]
$(0, 1)$에서 벽을 넘지 못하는 자유 입자의 첫째 준위는 $\frac{\pi^2}{2} \approx 4.935$입니다. 상수함수 $1$을 시험함수로 쓰고 기울기의 에너지만 계산하면 $0$이 나옵니다. 상수함수는 경계에서 $0$이 아니어서 $X = \mathbf{H}^1_0((0, 1); \mathbb{C})$에 들지 않으므로 (1)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[$e^{-x^2}$에 $x^2e^{-x^2}$을 더 넣었는데 첫째 준위의 어림이 $0.8125$에서 내려가지 않았습니다. 왜 그렇습니까?]
$b = 1$은 $e^{-bx^2}$의 에너지가 가장 작은 곳입니다. $x^2e^{-x^2}$은 이 함수를 $b$로 미분한 것의 부호를 바꾼 것이므로, 그쪽으로 조금 움직여도 에너지가 일차로는 바뀌지 않습니다. 그래서 행렬에서 두 함수는 서로 섞이지 않습니다. $x^4e^{-x^2}$까지 넣으면 $0.80461$로 내려갑니다.
:::

:::check[단위벡터인 시험함수의 에너지가 첫째 준위보다 $0.01$만큼 크고 둘째 준위까지의 간격이 $2$이면, 함수는 얼마나 틀릴 수 있습니까?]
(3)의 (ii)에 의해 $e$와 직교하는 부분의 노름의 제곱이 $0.005$ 이하이므로 노름은 약 $0.071$ 이하입니다. 에너지의 오차보다 훨씬 큽니다.
:::
