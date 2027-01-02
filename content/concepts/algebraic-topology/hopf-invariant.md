---
title: 호프 불변량
title_en: Hopf Invariant
aliases: [호프 불변량, 호프 불변량이 1 인 사상, 구면 사이의 영호모토픽이 아닌 사상, Hopf invariant, Hopf invariant one]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55Q25", "55N45", "55Q40"]
level: grad
summary: 차원이 2n−1 인 구면에서 n차원 구면으로 가는 사상으로 세포를 붙인 공간에서 n차 생성원의 제곱이 꼭대기 생성원의 몇 배인지를 호프 불변량이라 한다. 이 정수는 사상의 호모토피류만으로 정해지고 앞뒤에 구면의 자기 사상을 이을 때 사상도로 변한다. 호프 사상에서는 1 이나 −1 이고, n 이 짝수이면 모든 짝수가 나오므로 호모토피류가 무한히 많다.
requires: [finite-cw-complex, singular-homology-of-sphere-maps, degree-of-a-sphere-map, cup-product, singular-cohomology, homotopy-of-maps, cohomology-ring-of-complex-projective-space, homology-of-skeleta, relative-singular-homology, universal-coefficient-theorem-for-cohomology, pasting-lemma, graded-commutativity-of-cup-product, homology-of-projective-spaces, local-degree-computations, wedge-of-spaces, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, cohomology-ring-of-a-product, degree-of-reflections-and-antipodal-map]
sources:
  - ref: lackmann-octonionic-projective-plane
    loc: "4.1. Connection with the Hopf invariant 1 problem, pp. 7–8"
    checked: original
    note: "출처는 사상의 사상기둥(mapping cylinder 라고 적는다)의 n 차와 2n 차 생성원으로 τ² = H(f)·σ 로 정의하고, 부호가 S^{2n−1} 의 방향에만 달려 있다고 적는다. 이 항목은 세포를 붙인 공간에서 표준 생성원으로 부호까지 정해 정의한다. 출처의 Theorem 4.2 는 팔원수 사영평면의 붙임 사상에 대한 것이고, 푸앵카레 쌍대성으로 제곱을 계산하는 길은 이 항목의 (4)가 기대는 복소사영공간의 코호몰로지 환과 같다. 호프 불변량이 1 인 사상이 있는 차원에 대한 애덤스의 결과는 출처의 서술을 옮긴 것이고 여기서 증명하지 않는다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications, p. 114, Example 38.7"
    checked: original
    note: "ℂP² 의 컵곱으로 S³ 에서 S² 로 가는 붙임 사상이 본질적임을 보이는 예이다. 이 항목의 (2)와 (4)는 이것을 정수 하나의 계산으로 적는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "11.5 절, Definition 11.5.1, Theorem 11.5.1, p.258, Theorem 11.5.7, p.259"
    checked: original
    note: "Definition 11.5.1 은 이 항목처럼 구면에 세포를 붙인 공간에서 호프 불변량을 정의한다. 생성원을 고르는 방법은 적지 않는다. 호모토피 불변성, 홀수 차원에서 0 이라는 것, 호프 사상의 불변량이 1 이라는 것은 정의 뒤의 문단에 있고 (2), (4)와 겹친다. Theorem 11.5.1 은 n 이 짝수일 때 불변량이 2 인 사상이 있다는 것으로 (5)와 같으며, 두 구면의 곱의 붙임 사상에 접는 사상을 합성한 것이라고 적고 증명은 다른 책을 가리킨다. Theorem 11.5.7 은 비고 '호프 불변량이 1 인 사상'의 애덤스의 결과이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$는 정수이고 호몰로지와 코호몰로지는 정수 계수이다. [[finite-cw-complex|유한 CW 복합체]]와 세포 붙이기 $X \cup_\varphi \mathbb{B}^k$, 함수 $\psi_n : \mathbb{B}^n \to \mathbb{S}^n$은 그 항목의 것이고, $\mathbb{S}^n$에는 점 $e_{n+1}$과 그 여집합을 세포로 하는 세포 구조를 준다. 표준 생성원 $\zeta_n \in H_n(\mathbb{S}^n)$과 $\omega_{2n} \in H_{2n}(\mathbb{B}^{2n}, \mathbb{S}^{2n-1})$은 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 것, 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것이다. $\smile$는 [[cup-product|컵곱]], $\langle a, \xi \rangle$는 [[singular-cohomology|특이 코호몰로지]]의 평가이다.

**세포를 붙인 공간.** 연속함수 $f : \mathbb{S}^{2n-1} \to \mathbb{S}^n$에 대하여
$$
C_f = \mathbb{S}^n \cup_f \mathbb{B}^{2n}
$$
이라 하고, 포함함수를 $i_f : \mathbb{S}^n \to C_f$, $2n$-세포의 특성 사상을 $\Phi_f : \mathbb{B}^{2n} \to C_f$로 쓴다.

**표준 생성원.** 아래 (1)에 의해, $H_{2n}(C_f, \mathbb{S}^n)$에서의 상이 $(\Phi_f)_*\omega_{2n}$인 $u_f \in H_{2n}(C_f)$와
$$
\begin{aligned}
\langle \alpha_f, (i_f)_*\zeta_n \rangle &= 1, \\
\langle \beta_f, u_f \rangle &= 1
\end{aligned}
$$
인 $\alpha_f \in H^n(C_f)$, $\beta_f \in H^{2n}(C_f)$가 각각 정확히 하나 있다.

**호프 불변량.**
$$
\alpha_f \smile \alpha_f = H(f)\,\beta_f
$$
인 정수 $H(f)$가 정확히 하나 있다. 이것을 $f$의 **호프 불변량**(Hopf invariant)이라 한다. 곧 $H(f) = \langle \alpha_f \smile \alpha_f, u_f \rangle$이다.

다음이 성립한다. $f$, $f'$은 $\mathbb{S}^{2n-1}$에서 $\mathbb{S}^n$으로 가는 연속함수이다.

1. (생성원) $H_n(C_f)$는 $(i_f)_*\zeta_n$을, $H_{2n}(C_f)$는 $u_f$를, $H^n(C_f)$는 $\alpha_f$를, $H^{2n}(C_f)$는 $\beta_f$를 기저로 갖는다. $u_f$, $\alpha_f$, $\beta_f$는 위의 조건으로 정확히 하나씩 정해진다.
2. (호모토피 불변성) $f$와 $f'$이 [[homotopy-of-maps|호모토픽]]하면 $H(f) = H(f')$이다. $f$가 영호모토픽이면 $H(f) = 0$이다. $n$이 홀수이면 모든 $f$에서 $H(f) = 0$이다.
3. (합성) $g : \mathbb{S}^{2n-1} \to \mathbb{S}^{2n-1}$의 사상도가 $c$이고 $k : \mathbb{S}^n \to \mathbb{S}^n$의 사상도가 $d$이면
   $$
   H(k \circ f \circ g) = c\,d^2\,H(f)
   $$
   이다.
4. (호프 사상) $n = 2$일 때 [[cohomology-ring-of-complex-projective-space|호프 사상]] $\eta : \mathbb{S}^3 \to \mathbb{S}^2$의 호프 불변량은 $1$이거나 $-1$이다. 따라서 모든 정수는 어떤 연속함수 $\mathbb{S}^3 \to \mathbb{S}^2$의 호프 불변량이다.
5. ($n$이 짝수일 때) $n$이 짝수이면 $H(w) = 2$이거나 $H(w) = -2$인 $w : \mathbb{S}^{2n-1} \to \mathbb{S}^n$이 있다. 따라서 모든 짝수는 어떤 $f$의 호프 불변량이고, 정수 $m$마다 정해진 연속함수 $f_m : \mathbb{S}^{2n-1} \to \mathbb{S}^n$으로서 $m \ne m'$이면 $f_m$과 $f_{m'}$이 호모토픽하지 않은 것이 있다.
:::

:::english
$n \ge 2$ is an integer, and homology and cohomology have integer coefficients. [[finite-cw-complex|Finite CW complexes]], the attaching of cells $X \cup_\varphi \mathbb{B}^k$ and the map $\psi_n : \mathbb{B}^n \to \mathbb{S}^n$ are those of that item, and $\mathbb{S}^n$ is given the cell structure whose cells are the point $e_{n+1}$ and its complement. The standard generators $\zeta_n \in H_n(\mathbb{S}^n)$ and $\omega_{2n} \in H_{2n}(\mathbb{B}^{2n}, \mathbb{S}^{2n-1})$ are those of [[singular-homology-of-sphere-maps|degree and singular homology]], and degrees are those of [[degree-of-a-sphere-map|the degree of a map between spheres]]. $\smile$ is the [[cup-product|cup product]] and $\langle a, \xi \rangle$ is the evaluation of [[singular-cohomology|singular cohomology]].

**The space with a cell attached.** For a continuous map $f : \mathbb{S}^{2n-1} \to \mathbb{S}^n$ put
$$
C_f = \mathbb{S}^n \cup_f \mathbb{B}^{2n},
$$
and write $i_f : \mathbb{S}^n \to C_f$ for the inclusion and $\Phi_f : \mathbb{B}^{2n} \to C_f$ for the characteristic map of the $2n$-cell.

**Standard generators.** By (1) below there is exactly one $u_f \in H_{2n}(C_f)$ whose image in $H_{2n}(C_f, \mathbb{S}^n)$ is $(\Phi_f)_*\omega_{2n}$, and there are exactly one $\alpha_f \in H^n(C_f)$ and exactly one $\beta_f \in H^{2n}(C_f)$ with
$$
\begin{aligned}
\langle \alpha_f, (i_f)_*\zeta_n \rangle &= 1, \\
\langle \beta_f, u_f \rangle &= 1.
\end{aligned}
$$

**Hopf invariant.** There is exactly one integer $H(f)$ with
$$
\alpha_f \smile \alpha_f = H(f)\,\beta_f.
$$
It is called the **Hopf invariant** of $f$. That is, $H(f) = \langle \alpha_f \smile \alpha_f, u_f \rangle$.

The following hold. $f$ and $f'$ are continuous maps from $\mathbb{S}^{2n-1}$ to $\mathbb{S}^n$.

1. (Generators) $H_n(C_f)$ has basis $(i_f)_*\zeta_n$, $H_{2n}(C_f)$ has basis $u_f$, $H^n(C_f)$ has basis $\alpha_f$, and $H^{2n}(C_f)$ has basis $\beta_f$. Each of $u_f$, $\alpha_f$, $\beta_f$ is determined uniquely by the conditions above.
2. (Homotopy invariance) If $f$ and $f'$ are [[homotopy-of-maps|homotopic]], then $H(f) = H(f')$. If $f$ is null-homotopic, then $H(f) = 0$. If $n$ is odd, then $H(f) = 0$ for every $f$.
3. (Composition) If $g : \mathbb{S}^{2n-1} \to \mathbb{S}^{2n-1}$ has degree $c$ and $k : \mathbb{S}^n \to \mathbb{S}^n$ has degree $d$, then
   $$
   H(k \circ f \circ g) = c\,d^2\,H(f).
   $$
4. (Hopf map) For $n = 2$ the Hopf invariant of the [[cohomology-ring-of-complex-projective-space|Hopf map]] $\eta : \mathbb{S}^3 \to \mathbb{S}^2$ is $1$ or $-1$. Hence every integer is the Hopf invariant of some continuous map $\mathbb{S}^3 \to \mathbb{S}^2$.
5. ($n$ even) If $n$ is even, there is a map $w : \mathbb{S}^{2n-1} \to \mathbb{S}^n$ with $H(w) = 2$ or $H(w) = -2$. Hence every even integer is the Hopf invariant of some $f$, and there are continuous maps $f_m : \mathbb{S}^{2n-1} \to \mathbb{S}^n$, one for each integer $m$, such that $f_m$ and $f_{m'}$ are not homotopic if $m \ne m'$.
:::

## 직관

$\mathbb{S}^{2n-1}$에서 $\mathbb{S}^n$으로 가는 사상은 양의 차수의 호몰로지에서 늘 $0$입니다. 두 구면의 호몰로지가 있는 차수가 다르기 때문입니다. 그래서 사상 자신을 보는 대신, 그 사상을 따라 공을 붙인 공간 $C_f$를 봅니다. $C_f$의 호몰로지도 $f$에 관계없이 $0$, $n$, $2n$차에 하나씩이지만, $n$차 생성원을 제곱하면 $2n$차에 떨어지므로 그 결과가 생성원의 몇 배인지는 $f$에 따라 달라질 수 있습니다. 이 배수가 호프 불변량입니다.

$n$차 생성원의 부호는 제곱하면 사라집니다. 그래서 $\mathbb{S}^n$ 쪽에 사상도 $d$인 사상을 이으면 $d^2$이 곱해지고, $\mathbb{S}^{2n-1}$ 쪽에 사상도 $c$인 사상을 이으면 공이 $c$번 겹쳐 붙으므로 $c$가 곱해집니다.

제곱이 $0$이 아닌 공간을 이미 알고 있으면 호프 불변량이 $0$이 아닌 사상을 얻습니다. $\mathbb{C}\mathrm{P}^2$는 $\mathbb{S}^2$에 $\eta$로 공을 붙인 것이고 거기서 제곱이 생성원이므로 $H(\eta) = \pm 1$입니다. $n$이 짝수이면 $\mathbb{S}^n \times \mathbb{S}^n$에서 두 구면의 류를 더한 것의 제곱이 생성원의 $2$배입니다. 두 구면을 하나로 접으면 이 공간에서 $C_w$로 가는 사상이 생기고, $2$라는 수가 그대로 옮겨집니다.

## 증명

:::idea
(1)은 세포의 차원이 이웃하지 않는다는 것에서 나온다. 나머지는 모두 한 가지 비교로 얻는다. 두 공간 $C_f$, $C_{f'}$ 사이의 사상이 $\mathbb{S}^n$에서 사상도 $d$이고 $2n$차 생성원을 $e$배로 보내면 $d^2H(f) = e\,H(f')$이다. 호모토피, 합성, 곱공간마다 알맞은 사상을 만들고 $d$와 $e$를 센다.
:::

:::hint
$T : C_f \to C_{f'}$이 연속이고 $T(\mathbb{S}^n) \subseteq \mathbb{S}^n$일 때 $T^*\alpha_{f'}$은 $\alpha_f$의 몇 배인가? 그 제곱을 두 가지로 계산해 보라.
:::

:::hint
(5)에서 $\mathbb{S}^n \times \mathbb{S}^n$의 $2n$-세포의 붙임 사상은 $\mathbb{S}^n \times \{e_{n+1}\}$과 $\{e_{n+1}\} \times \mathbb{S}^n$의 합집합에 값을 갖는다. 이 합집합을 $\mathbb{S}^n$ 하나로 접어 보라.
:::

:::proof
$n \ge 2$이므로 $n \le 2n - 2$이다. $f$의 값은 $\mathbb{S}^n$의 $(2n-1)$-뼈대인 $\mathbb{S}^n$ 전체에 들므로 유한 CW 복합체의 (4)에 의해 $C_f$는 차원이 $0$, $n$, $2n$인 세포를 하나씩 갖는 유한 CW 복합체이고 $\mathbb{S}^n$은 그 부분 복합체이다.

**(1)** [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 (2)에 의해 $H_q(C_f, \mathbb{S}^n)$은 $q \ne 2n$에서 영가군이고 $H_{2n}(C_f, \mathbb{S}^n)$은 $(\Phi_f)_*\omega_{2n}$을 기저로 갖는다. $n$과 $n + 1$은 $2n$보다 작으므로, 쌍의 긴 완전열([[relative-singular-homology|상대 특이 호몰로지]]의 (2))에 의해 $(i_f)_* : H_n(\mathbb{S}^n) \to H_n(C_f)$는 동형사상이고 $(i_f)_*\zeta_n$은 기저를 이룬다. $2n$과 $2n - 1$은 $n$보다 크므로 $H_{2n}(\mathbb{S}^n)$과 $H_{2n-1}(\mathbb{S}^n)$은 영가군이고, $H_{2n}(C_f) \to H_{2n}(C_f, \mathbb{S}^n)$은 동형사상이다. 따라서 $u_f$가 정확히 하나 있고 기저를 이룬다.

$q = n$이거나 $q = 2n$일 때 $C_f$에는 차원이 $q - 1$이나 $q + 1$인 세포가 없다. 실제로 $n - 1 \ge 1$, $n + 1 < 2n$, $n < 2n - 1$이다. [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (2)의 (v)에 의해 그런 $q$에서 평가 준동형 $H^q(C_f) \to \operatorname{ModHom}_{\mathbb{Z}}(H_q(C_f), \mathbb{Z})$는 동형사상이다. $H_q(C_f)$의 기저가 원소 하나이므로 그 원소에서의 값이 $1$인 류가 정확히 하나 있고 $H^q(C_f)$의 기저를 이룬다. 이것이 $\alpha_f$와 $\beta_f$이다. $\alpha_f \smile \alpha_f \in H^{2n}(C_f)$이므로 $H(f)$가 정확히 하나 있고, $u_f$에서의 값을 보면 $H(f) = \langle \alpha_f \smile \alpha_f, u_f \rangle$이다.

**비교.** $T : C_f \to C_{f'}$이 연속이고, 사상도가 $d$인 $k : \mathbb{S}^n \to \mathbb{S}^n$에 대하여 $T \circ i_f = i_{f'} \circ k$라 하자. 또 정수 $e$에 대하여
$$
T_*(\Phi_f)_*\omega_{2n} = e\,(\Phi_{f'})_*\omega_{2n} \qquad (*)
$$
가 $H_{2n}(C_{f'}, \mathbb{S}^n)$에서 성립한다고 하자. 그러면
$$
d^2H(f) = e\,H(f') \qquad (**)
$$
이다. 실제로 $T_*u_f$와 $e\,u_{f'}$은 $H_{2n}(C_{f'}, \mathbb{S}^n)$에서의 상이 같으므로 $T_*u_f = e\,u_{f'}$이다. 또
$$
\begin{aligned}
&\langle T^*\alpha_{f'}, (i_f)_*\zeta_n \rangle \\
&\quad = \langle \alpha_{f'}, (i_{f'})_*k_*\zeta_n \rangle = d
\end{aligned}
$$
이므로 $T^*\alpha_{f'} = d\,\alpha_f$이다. 따라서
$$
\begin{aligned}
d^2H(f) &= \langle T^*(\alpha_{f'} \smile \alpha_{f'}), u_f \rangle \\
&= \langle \alpha_{f'} \smile \alpha_{f'}, T_*u_f \rangle \\
&= e\,H(f')
\end{aligned}
$$
이다.

또 $T : C_f \to C_{f'}$이 함수이고 $T \circ i_f$와 $T \circ \Phi_f$가 연속이면 $T$는 연속이다. $C_f$의 위상은 $F \cap \mathbb{S}^n$과 $\Phi_f^{-1}(F)$가 닫혀 있는 $F$ 전체를 닫힌집합으로 하는 위상이기 때문이다.

**(2)** $G : \mathbb{S}^{2n-1} \times [0, 1] \to \mathbb{S}^n$이 $f$에서 $f'$으로의 호모토피라 하자. $s \in [0, 1]$에 대하여 $\rho = (1 + s)/2$로 두고, $x \in \mathbb{B}^{2n}$에서 $\Gamma(x, s) \in C_{f'}$을
$$
\begin{aligned}
&\lVert x \rVert \le \rho \text{이면 } \Phi_{f'}(\rho^{-1}x), \\
&\lVert x \rVert \ge \rho \text{이면 } \\
&\quad G\Bigl(\frac{x}{\lVert x \rVert},\ 1 - 2(\lVert x \rVert - \rho)\Bigr)
\end{aligned}
$$
로 정하자. $\rho \ge 1/2$이고 $\rho \le \lVert x \rVert \le 1$이면 $0 \le 2(\lVert x \rVert - \rho) \le 1$이므로 식에 뜻이 있다. $\lVert x \rVert = \rho$이면 첫째 값은 $f'(x/\lVert x \rVert)$이고 둘째 값은 $G(x/\lVert x \rVert, 1) = f'(x/\lVert x \rVert)$이라 같다. 두 조건은 $\mathbb{B}^{2n} \times [0, 1]$의 닫힌집합을 정하고 각각에서 식은 연속이므로 [[pasting-lemma|붙이기 보조정리]]에 의해 $\Gamma$는 연속이다. $\lVert x \rVert = 1$이면 $\Gamma(x, s) = G(x, s) \in \mathbb{S}^n$이므로, $\Gamma$는 쌍의 사상 $(\mathbb{B}^{2n}, \mathbb{S}^{2n-1}) \to (C_{f'}, \mathbb{S}^n)$ 사이의 쌍의 호모토피이다. $\Gamma_s(x) = \Gamma(x, s)$로 쓰면 $\Gamma_1 = \Phi_{f'}$이고, $\mathbb{S}^{2n-1}$에서 $\Gamma_0 = f$이다.

$T : C_f \to C_{f'}$을 $\mathbb{S}^n$에서 항등함수, $\lVert x \rVert < 1$인 $x$에서 $T(\Phi_f(x)) = \Gamma_0(x)$로 정하면 $T \circ \Phi_f = \Gamma_0$이므로 $T$는 연속이다. $k$는 항등함수이고 $d = 1$이다. 상대 특이 호몰로지의 (3)의 (iii)에 의해 $T_*(\Phi_f)_*\omega_{2n} = (\Gamma_0)_*\omega_{2n} = (\Gamma_1)_*\omega_{2n} = (\Phi_{f'})_*\omega_{2n}$이므로 $(*)$가 $e = 1$로 성립한다. $(**)$에 의해 $H(f) = H(f')$이다.

$f$가 영호모토픽이면 방금 보인 것에 의해 $f$가 값이 $y$인 상수함수일 때 $H(f) = 0$임을 보이면 된다. $\mathbb{S}^n$에서 항등함수이고 $2n$-세포를 $y$로 보내는 $r : C_f \to \mathbb{S}^n$은 $r \circ \Phi_f$가 상수함수이므로 연속이고 $r \circ i_f$는 항등함수이다. $\langle \sigma, \zeta_n \rangle = 1$인 $\sigma \in H^n(\mathbb{S}^n)$을 잡으면([[universal-coefficient-theorem-for-cohomology|보편 계수 정리]]의 (2)의 (v)) $\langle r^*\sigma, (i_f)_*\zeta_n \rangle = 1$이므로 $\alpha_f = r^*\sigma$이다. $\sigma \smile \sigma$는 영가군 $H^{2n}(\mathbb{S}^n)$의 원소이므로 $\alpha_f \smile \alpha_f = r^*(\sigma \smile \sigma) = 0$이고 $H(f) = 0$이다.

$n$이 홀수이면 $H^{2n}(C_f) \cong \mathbb{Z}$에 $2x = 0$인 $x \ne 0$이 없으므로 [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (5)의 (ii)에 의해 $\alpha_f \smile \alpha_f = 0$이다.

**(3)** ($H(k \circ f) = d^2H(f)$) $T : C_f \to C_{k \circ f}$를 $\mathbb{S}^n$에서 $k$, $\lVert x \rVert < 1$인 $x$에서 $T(\Phi_f(x)) = \Phi_{k \circ f}(x)$로 정하자. $\lVert x \rVert = 1$이면 $T(\Phi_f(x)) = k(f(x)) = \Phi_{k \circ f}(x)$이므로 $T \circ \Phi_f = \Phi_{k \circ f}$이고 $T$는 연속이다. $(*)$는 $e = 1$로 성립하므로 $(**)$에서 $d^2H(f) = H(k \circ f)$이다.

($H(f \circ g) = c\,H(f)$) $\hat g : \mathbb{B}^{2n} \to \mathbb{B}^{2n}$을 $\hat g(0) = 0$, $x \ne 0$에서 $\hat g(x) = \lVert x \rVert g(x/\lVert x \rVert)$로 정하자. $\lVert \hat g(x) \rVert = \lVert x \rVert$이므로 $\hat g$는 $0$에서도 연속이고, $\mathbb{S}^{2n-1}$에서는 $g$이다. $2n \ge 2$이므로 사상도와 특이 호몰로지의 (3)의 (i)에 의해 $\hat g_*\omega_{2n} = c\,\omega_{2n}$이다. $T : C_{f \circ g} \to C_f$를 $\mathbb{S}^n$에서 항등함수, $\lVert x \rVert < 1$인 $x$에서 $T(\Phi_{f \circ g}(x)) = \Phi_f(\hat g(x))$로 정하자. $\lVert x \rVert = 1$이면 $\Phi_f(\hat g(x)) = f(g(x)) = \Phi_{f \circ g}(x)$이므로 $T \circ \Phi_{f \circ g} = \Phi_f \circ \hat g$이고 $T$는 연속이다. 따라서
$$
\begin{aligned}
&T_*(\Phi_{f \circ g})_*\omega_{2n} \\
&\quad = (\Phi_f)_*\hat g_*\omega_{2n} = c\,(\Phi_f)_*\omega_{2n}
\end{aligned}
$$
이고 $(*)$는 $e = c$로 성립한다. $d = 1$이므로 $(**)$에서 $H(f \circ g) = c\,H(f)$이다. 두 식을 이으면 $H(k \circ f \circ g) = c\,H(k \circ f) = c\,d^2H(f)$이다.

**(4)** $\pi_1 : \mathbb{S}^3 \to \mathbb{C}\mathrm{P}^1$이 표준 몫사상이고 $\theta : \mathbb{C}\mathrm{P}^1 \to \mathbb{S}^2$가 $\eta = \theta \circ \pi_1$인 위상동형사상이며 $j : \mathbb{C}\mathrm{P}^1 \to \mathbb{C}\mathrm{P}^2$가 포함함수라 하자. $g = j \circ \theta^{-1} : \mathbb{S}^2 \to \mathbb{C}\mathrm{P}^2$는 연속인 단사이고, [[homology-of-projective-spaces|사영공간의 호몰로지]]의 (4)에 의해 $4$-세포의 특성 사상 $\Phi_4 : \mathbb{B}^4 \to \mathbb{C}\mathrm{P}^2$는 $\mathbb{S}^3$에서 $j \circ \pi_1 = g \circ \eta$이고 열린 공을 $\mathbb{C}\mathrm{P}^2 - \mathbb{C}\mathrm{P}^1$로 전단사로 보낸다. 유한 CW 복합체의 (4)의 (ii)에 의해 $C_\eta$는 $\mathbb{C}\mathrm{P}^2$와 위상동형이다. (1)에 의해 $\alpha_\eta$는 $H^2(C_\eta)$의 기저를 이루므로, [[cohomology-ring-of-complex-projective-space|복소사영공간의 코호몰로지 환]]의 (2)에 의해 $\alpha_\eta \smile \alpha_\eta$는 $H^4(C_\eta)$의 기저를 이룬다. $\beta_\eta$도 그러하므로 $H(\eta) = \pm 1$이다.

정수 $m$에 대하여 [[local-degree-computations|국소 차수의 계산과 모든 정수의 사상도]]의 (4)에 의해 사상도가 $m$인 $g_m : \mathbb{S}^3 \to \mathbb{S}^3$이 있고, (3)에 의해 $H(\eta \circ g_m) = m\,H(\eta)$이다. $m$이 모든 정수를 지나면 이 값도 모든 정수를 지난다.

**(5)** $n$이 짝수라 하고 $b = e_{n+1} \in \mathbb{S}^n$으로 쓰자.

(공 둘의 곱) $z = (u, v) \in \mathbb{R}^n \times \mathbb{R}^n$에 대하여 $\nu(z) = \max(\lVert u \rVert, \lVert v \rVert)$로 두고
$$
\begin{aligned}
&\lambda : \mathbb{B}^{2n} \to \mathbb{B}^n \times \mathbb{B}^n, \\
&\lambda(0) = 0, \\
&\lambda(z) = \frac{\lVert z \rVert}{\nu(z)}\,z \quad (z \ne 0)
\end{aligned}
$$
라 하자. $\nu(\lambda(z)) = \lVert z \rVert$이므로 값은 $\mathbb{B}^n \times \mathbb{B}^n$에 들고 $\lambda$는 $0$에서도 연속이다. $y \ne 0$을 $\nu(y)\lVert y \rVert^{-1}y$로, $0$을 $0$으로 보내는 함수도 노름이 $\nu(y)$이므로 연속이고 $\lambda$의 역이다. 따라서 $\lambda$는 위상동형사상이고, $\lVert z \rVert = 1$인 것은 정확히 $\lambda(z)$의 두 성분 가운데 적어도 하나의 노름이 $1$일 때이다.

$\Psi = (\psi_n \times \psi_n) \circ \lambda : \mathbb{B}^{2n} \to \mathbb{S}^n \times \mathbb{S}^n$이라 하고
$$
\begin{aligned}
Y = \{(x, y) &\in \mathbb{S}^n \times \mathbb{S}^n : \\
&x = b \text{이거나 } y = b\}
\end{aligned}
$$
라 하자. $\psi_n$은 $\mathbb{S}^{n-1}$을 $b$로 보내고 $\mathring{\mathbb{B}}^n$을 $\mathbb{S}^n - \{b\}$로 전단사로 보내므로, $\Psi$는 $\mathbb{S}^{2n-1}$을 $Y$ 안으로 보내고 $\mathring{\mathbb{B}}^{2n}$을 $(\mathbb{S}^n \times \mathbb{S}^n) - Y$로 전단사로 보낸다. 유한 CW 복합체의 (6)과 (2)에 의해 $Y$는 $\mathbb{S}^n \times \mathbb{S}^n$의 닫힌집합인 세포의 합집합이므로 부분 복합체이고, 그 세포의 차원은 $0$, $n$, $n$이다. 그 항목의 (4)의 (ii)에 의해 $\mathbb{S}^n \times \mathbb{S}^n$은 $Y$에 $\Psi$의 제한으로 $2n$-세포를 붙인 공간과 위상동형이고, $\Psi$는 그 세포의 특성 사상에 대응한다. 따라서 뼈대의 상대 호몰로지의 (2)에 의해 $H_{2n}(\mathbb{S}^n \times \mathbb{S}^n, Y)$는 $\Psi_*\omega_{2n}$을 기저로 갖는다. $Y$의 세포의 차원은 $2n - 1$보다 작으므로 같은 항목의 (3)에 의해 $H_{2n}(Y)$와 $H_{2n-1}(Y)$는 영가군이고, $H_{2n}(\mathbb{S}^n \times \mathbb{S}^n) \to H_{2n}(\mathbb{S}^n \times \mathbb{S}^n, Y)$는 동형사상이다. $\Psi_*\omega_{2n}$에 대응하는 $H_{2n}(\mathbb{S}^n \times \mathbb{S}^n)$의 기저를 이루는 원소를 $v$라 하자.

(접기) $(x, b)$를 $x$로, $(b, y)$를 $y$로 보내는 $\nabla : Y \to \mathbb{S}^n$은 [[wedge-of-spaces|쐐기공간과 그 기본군]]의 (2)에 의해 연속이다.
$$
w = \nabla \circ \Psi|_{\mathbb{S}^{2n-1}} : \mathbb{S}^{2n-1} \to \mathbb{S}^n
$$
이라 하자. $T : \mathbb{S}^n \times \mathbb{S}^n \to C_w$를 $Y$에서는 $i_w \circ \nabla$로, $\lVert z \rVert < 1$인 $z$의 $\Psi(z)$에서는 $\Phi_w(z)$로 정하자. $\lVert z \rVert = 1$이면 $T(\Psi(z)) = w(z) = \Phi_w(z)$이므로 $\mathbb{B}^{2n}$ 전체에서 $T \circ \Psi = \Phi_w$이다. $\psi_n$이 전사이므로 $\Psi$는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전사, 곧 [[open-or-closed-surjection-is-a-quotient-map|몫사상]]이고, 따라서 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (1)에 의해 $T$는 연속이다. $T$는 쌍의 사상 $(\mathbb{S}^n \times \mathbb{S}^n, Y) \to (C_w, \mathbb{S}^n)$이고 $T_*\Psi_*\omega_{2n} = (\Phi_w)_*\omega_{2n}$이므로 $T_*v = u_w$이다.

(제곱) $\langle \sigma, \zeta_n \rangle = 1$인 $\sigma \in H^n(\mathbb{S}^n)$을 잡으면 $1$과 $\sigma$는 $\mathbb{S}^n$의 코호몰로지의 기저이다. [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)에 의해 $\sigma \times 1$과 $1 \times \sigma$는 $H^n(\mathbb{S}^n \times \mathbb{S}^n)$의, $\sigma \times \sigma$는 $H^{2n}(\mathbb{S}^n \times \mathbb{S}^n)$의 기저이다. 정수 $m_1$, $m_2$로 $T^*\alpha_w = m_1(\sigma \times 1) + m_2(1 \times \sigma)$라 쓰자. $\iota_1(x) = (x, b)$이면 $T \circ \iota_1 = i_w$이므로 $\iota_1^*T^*\alpha_w = i_w^*\alpha_w$이고, 그 $\zeta_n$에서의 값은 $1$이므로 이것은 $\sigma$이다. 한편 $\sigma \times 1 = \operatorname{pr}_1^*\sigma$, $1 \times \sigma = \operatorname{pr}_2^*\sigma$이고 $\operatorname{pr}_1 \circ \iota_1$은 항등함수, $\operatorname{pr}_2 \circ \iota_1$은 상수함수이다. 상수함수는 한 점 공간을 지나므로 $n$차에서 영 준동형을 유도한다. 따라서 $\iota_1^*T^*\alpha_w = m_1\sigma$이고 $m_1 = 1$이다. $\iota_2(y) = (b, y)$로 같은 계산을 하면 $m_2 = 1$이다.

$n$이 짝수이므로 컵곱의 등급 교환성의 (3)의 (ii)에서 부호는 모두 $1$이고, $\sigma \smile \sigma = 0$이므로
$$
\begin{aligned}
&(\sigma \times 1 + 1 \times \sigma)^2 \\
&\quad = (\sigma \times 1) \smile (1 \times \sigma) \\
&\qquad + (1 \times \sigma) \smile (\sigma \times 1) \\
&\quad = 2\,(\sigma \times \sigma)
\end{aligned}
$$
이다. 그러므로
$$
\begin{aligned}
H(w) &= \langle \alpha_w \smile \alpha_w, T_*v \rangle \\
&= \langle T^*(\alpha_w \smile \alpha_w), v \rangle \\
&= 2\,\langle \sigma \times \sigma, v \rangle
\end{aligned}
$$
이다. 차원이 $2n - 1$인 세포가 $\mathbb{S}^n \times \mathbb{S}^n$에 없으므로 $2n$차의 평가 준동형은 보편 계수 정리의 (2)의 (v)에 의해 동형사상이고, $\sigma \times \sigma$와 $v$는 각각 기저를 이루므로 $\langle \sigma \times \sigma, v \rangle = \pm 1$이다. 따라서 $H(w) = \pm 2$이다.

정수 $m$에 대하여 국소 차수의 계산과 모든 정수의 사상도의 (4)에 의해 사상도가 $m$인 $g_m : \mathbb{S}^{2n-1} \to \mathbb{S}^{2n-1}$이 있다. $f_m = w \circ g_m$으로 두면 (3)에 의해 $H(f_m) = m\,H(w) = \pm 2m$이고 부호는 $m$과 관계없다. 이 값들은 모든 짝수를 지나고 $m$마다 다르므로, (2)에 의해 $m \ne m'$이면 $f_m$과 $f_{m'}$은 호모토픽하지 않다.
:::

## 예시와 반례

:::example[양의 차수의 호몰로지가 가르지 못하는 사상들]
$m$이 정수일 때 (4)의 $\eta \circ g_m : \mathbb{S}^3 \to \mathbb{S}^2$들은 호프 불변량이 $m\,H(\eta)$로 서로 다르므로 어느 둘도 호모토픽하지 않다. 그러나 축약 호몰로지에는 모두 영 준동형을 유도한다. 정의역의 축약 호몰로지는 $3$차에만, 공역의 것은 $2$차에만 있기 때문이다. 같은 차원의 구면 사이에서 사상도가 하던 일을 여기서는 호프 불변량이 한다.
:::

:::example[앞과 뒤의 대척 사상]
$\mathsf{a}_2(x) = -x$인 $\mathsf{a}_2 : \mathbb{S}^2 \to \mathbb{S}^2$의 사상도는 [[degree-of-reflections-and-antipodal-map|반사와 대척 사상의 사상도]]의 (3)에 의해 $(-1)^3 = -1$이다. (3)에 의해 $H(\mathsf{a}_2 \circ \eta) = (-1)^2H(\eta) = H(\eta)$이다. 그 (2)에 의해 사상도가 $-1$인, 한 좌표의 부호를 바꾸는 함수 $g : \mathbb{S}^3 \to \mathbb{S}^3$을 앞에 이으면 $H(\eta \circ g) = -H(\eta)$이다. 앞에 잇는 것과 뒤에 잇는 것은 다르게 작용한다.
:::

:::remark[호프 불변량이 1 인 사상]
$n = 2$에서는 호프 불변량이 $1$인 사상이 있다. 사원수 사영평면과 팔원수 사영평면의 붙임 사상이 $n = 4$와 $n = 8$에서 그런 사상을 준다는 것, 그리고 $n \ge 2$에서 이런 사상이 있는 $n$은 $2$, $4$, $8$뿐이라는 애덤스의 정리가 알려져 있다. 이 항목의 진술과 증명은 이 사실들을 쓰지 않는다.
:::

:::counterexample[n 이 1 이면]
$n = 1$이면 $2n - 1 = n$이라 정의가 뜻을 잃는다. $f : \mathbb{S}^1 \to \mathbb{S}^1$의 사상도가 $m \ne 0$이면 $\mathbb{S}^1 \cup_f \mathbb{B}^2$의 세포 사슬 복합체에서 $2$-세포의 경계가 $1$-세포의 $\pm m$배이므로 $2$차 호몰로지는 영가군이다. $u_f$로 쓸 생성원이 없다.
:::

## 확인 질문

:::check[홀수 차원]
연속함수 $\mathbb{S}^5 \to \mathbb{S}^3$의 호프 불변량으로 나올 수 있는 수는 무엇인가? 이것으로 이런 함수가 모두 영호모토픽이라고 말할 수 있는가?

---

$n = 3$은 홀수이므로 (2)에 의해 $0$뿐입니다. 그러나 호프 불변량이 $0$이라는 것은 영호모토픽이기 위한 필요조건일 뿐이고, (2)는 거꾸로 된 말을 하지 않습니다. 이 항목의 결과만으로는 그런 함수가 모두 영호모토픽인지 알 수 없습니다.
:::

:::check[두 번 이은 사상]
$k : \mathbb{S}^2 \to \mathbb{S}^2$의 사상도가 $2$이면 $k \circ \eta$는 어떤 $m$에 대한 $\eta \circ g_m$과 호프 불변량이 같은가?

---

$H(k \circ \eta) = 2^2H(\eta) = 4H(\eta)$이고 $H(\eta \circ g_m) = m\,H(\eta)$이므로 $m = 4$입니다.
:::
