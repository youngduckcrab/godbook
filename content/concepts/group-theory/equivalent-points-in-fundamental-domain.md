---
title: 기본 영역 안의 동치인 점과 안정자
title_en: Equivalent Points in the Fundamental Domain and Stabilizers
aliases: [기본 영역의 경계 붙이기, SL₂(ℤ) 의 안정자, boundary identifications]
kind: theorem
field: group-theory
msc: ["11", "20"]
level: undergrad
summary: "기본 영역 𝐅 의 서로 다른 두 점이 SL₂(ℤ) 의 작용으로 같은 궤도에 있는 것은 정확히 두 점이 𝐅 의 경계에 있고 허수축에 대해 대칭일 때이다. 안정자는 i 의 궤도에서 원소 4개, ρ = exp(2πi/3) 의 궤도에서 원소 6개이고, 그 밖의 모든 점에서는 {I₂, −I₂} 이다."
requires: [upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, fundamental-domain-of-sl2z, modular-group-is-a-free-product, orbit-of-an-action, stabilizer-and-fixed-points, group-action, cyclic-subgroup, order-of-cyclic-subgroup, order-of-an-element, complex-field, complex-conjugate, modulus-of-complex-number, addition-law-of-complex-exponential, cosine-and-sine, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/Modular.lean:445 (abs_c_le_one), 642 (serreTheorem_im_eq), 679 (cases_of_mem_fd_smul_mem_fd), 706 (stabilizer_of_ne), 722 (stabilizer_I), 732 (stabilizer_ρ), 762 (eq_one_or_neg_one_of_mem_fdo_mem_fd)"
    checked: original
    note: "(2)와 (4)의 근거이다. 출처는 ρ 와 ρ + 1 에서 나오는 원소를 행렬마다 나누어 적고, 이 항목은 (2)의 (라) 하나로 묶었다. 출처는 |c| ≤ 1 을 허수부의 어림으로 먼저 얻고, 이 항목은 기본 영역의 (3)의 등호 조건을 쓴다. 출처의 ρ 도 (−1 + √3 i)/2 이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절, Theorem 3.5, p.11–12"
    checked: original
    note: "(5)의 수 e_z 의 근거이다. 출처는 e_i = 2, e_ρ = 3, 그 밖의 점에서 1 이라고 값으로만 적는다. 같은 절의 기본 영역에서 모든 점의 상이 하나뿐이라는 출처의 문장은 원호 |τ| = 1 위에서 성립하지 않으며, (3)이 그 자리의 바른 진술이다."
  - ref: stein-modular-forms
    loc: "2.2절, Theorem 2.11 과 그 앞 문단, p.17"
    checked: original
    note: "출처의 영점 개수 공식에 i 에서 1/2, ρ 에서 1/3 이 곱해진다. 이 두 수가 (5)의 1/e_z 이다. 출처의 ρ 도 e^{2πi/3} 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이 항목에서 $G = SL_2(\mathbb{Z})$로 쓴다. 이 군은 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 상반평면 $\mathfrak{H}$ 위의 작용은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], $S$, $T$와 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 기본 영역 $\mathbf{F}$는 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 것이다. $G$-동치와 궤도 $G \cdot z$는 [[orbit-of-an-action|궤도]], 안정자 $G_z$는 [[stabilizer-and-fixed-points|안정자와 고정점]], 순환 부분군 $\langle \gamma \rangle$는 [[cyclic-subgroup|순환 부분군]]의 것이다. $G$-동치를 **$SL_2(\mathbb{Z})$-동치**라고도 한다. 켤레 $\overline{z}$는 [[complex-conjugate]]의 것이고,
$$
\rho = \exp(2\pi i/3)
$$
으로 쓴다.

다음이 성립한다.

1. (점 $\rho$) $\rho = \dfrac{-1 + \sqrt{3}\,i}{2}$이고 $\rho + 1 = -\overline{\rho} = \dfrac{1 + \sqrt{3}\,i}{2}$이다. $\rho^2 + \rho + 1 = 0$이고 $\rho^3 = 1$이다. $\rho$와 $\rho + 1$은 $\mathbf{F}$의 점이고 $|\rho| = |\rho + 1| = 1$이다.
2. ($\mathbf{F}$에서 $\mathbf{F}$로 가는 원소) $z \in \mathbf{F}$, $\gamma \in G$이고 $\gamma \cdot z \in \mathbf{F}$이면 $\operatorname{Im}(\gamma \cdot z) = \operatorname{Im} z$이고, $\gamma$가 $I_2$도 $-I_2$도 아니면 다음 가운데 적어도 하나가 성립한다.
   - (가) $\gamma$는 $T$이거나 $-T$이고, $\operatorname{Re} z = -1/2$이며 $\gamma \cdot z = z + 1$이다.
   - (나) $\gamma$는 $T^{-1}$이거나 $-T^{-1}$이고, $\operatorname{Re} z = 1/2$이며 $\gamma \cdot z = z - 1$이다.
   - (다) $\gamma$는 $S$이거나 $-S$이고, $|z| = 1$이며 $\gamma \cdot z = -1/z$이다.
   - (라) $z$와 $\gamma \cdot z$는 둘 다 $\{\rho, \rho + 1\}$의 원소이다.
3. ($\mathbf{F}$ 안의 동치인 두 점) $z$, $w \in \mathbf{F}$이고 $z \ne w$라 하자. $z$와 $w$가 $SL_2(\mathbb{Z})$-동치인 것은 정확히 $w = -\overline{z}$이고, $|\operatorname{Re} z| = 1/2$이거나 $|z| = 1$일 때이다. 따라서 $|\operatorname{Re} z| < 1/2$이고 $|z| > 1$인 점 $z$와 동치인 $\mathbf{F}$의 점은 $z$뿐이다.
4. ($\mathbf{F}$의 점의 안정자) $z \in \mathbf{F}$이면
   - (i) $G_i = \langle S \rangle$이고 $|G_i| = 4$이다.
   - (ii) $G_\rho = \langle ST \rangle$이고 $|G_\rho| = 6$이다.
   - (iii) $G_{\rho + 1} = \langle TS \rangle$이고 $|G_{\rho+1}| = 6$이다.
   - (iv) $z$가 $i$, $\rho$, $\rho + 1$이 아니면 $G_z = \{I_2, -I_2\}$이다.
5. (모든 점의 안정자) $z \in \mathfrak{H}$이면 $G_z$는 유한집합이고 $I_2$, $-I_2$를 원소로 가지며, $|G_z| = 2e_z$인 자연수 $e_z$가 있다. $z$가 $i$와 동치이면 $e_z = 2$, $\rho$와 동치이면 $e_z = 3$이고, 그 밖의 점에서는 $e_z = 1$이다. $i$와 $\rho$는 동치가 아니다. $z$와 $w$가 동치이면 $e_z = e_w$이다. 이 강의에서 $e_z$는 이 뜻으로 쓴다.
:::

:::english
In this entry we write $G = SL_2(\mathbb{Z})$. This group, its action on the upper half-plane $\mathfrak{H}$, $S$, $T$ and bottom rows, and the fundamental domain $\mathbf{F}$ are those of the entries on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, on the matrices $S$ and $T$ of $SL_2(\mathbb{Z})$, and on the fundamental domain of $SL_2(\mathbb{Z})$. $G$-equivalence and orbits $G \cdot z$, stabilizers $G_z$ and cyclic subgroups $\langle \gamma \rangle$ are those of the entries on orbits, on stabilizers and fixed points, and on cyclic subgroups. $G$-equivalent points are also called **$SL_2(\mathbb{Z})$-equivalent**. The conjugate $\overline{z}$ is that of the entry on the complex conjugate, and we write
$$
\rho = \exp(2\pi i/3).
$$

The following hold.

1. (The point $\rho$) $\rho = \dfrac{-1 + \sqrt{3}\,i}{2}$ and $\rho + 1 = -\overline{\rho} = \dfrac{1 + \sqrt{3}\,i}{2}$. Moreover $\rho^2 + \rho + 1 = 0$ and $\rho^3 = 1$. The points $\rho$ and $\rho + 1$ lie in $\mathbf{F}$, and $|\rho| = |\rho + 1| = 1$.
2. (Elements taking $\mathbf{F}$ to $\mathbf{F}$) If $z \in \mathbf{F}$, $\gamma \in G$ and $\gamma \cdot z \in \mathbf{F}$, then $\operatorname{Im}(\gamma \cdot z) = \operatorname{Im} z$, and if $\gamma$ is neither $I_2$ nor $-I_2$, at least one of the following holds.
   - (a) $\gamma$ is $T$ or $-T$, $\operatorname{Re} z = -1/2$ and $\gamma \cdot z = z + 1$.
   - (b) $\gamma$ is $T^{-1}$ or $-T^{-1}$, $\operatorname{Re} z = 1/2$ and $\gamma \cdot z = z - 1$.
   - (c) $\gamma$ is $S$ or $-S$, $|z| = 1$ and $\gamma \cdot z = -1/z$.
   - (d) $z$ and $\gamma \cdot z$ are both elements of $\{\rho, \rho + 1\}$.
3. (Equivalent points in $\mathbf{F}$) Let $z$, $w \in \mathbf{F}$ with $z \ne w$. Then $z$ and $w$ are $SL_2(\mathbb{Z})$-equivalent exactly when $w = -\overline{z}$ and, in addition, $|\operatorname{Re} z| = 1/2$ or $|z| = 1$. Hence the only point of $\mathbf{F}$ equivalent to a point $z$ with $|\operatorname{Re} z| < 1/2$ and $|z| > 1$ is $z$ itself.
4. (Stabilizers of points of $\mathbf{F}$) Let $z \in \mathbf{F}$.
   - (i) $G_i = \langle S \rangle$ and $|G_i| = 4$.
   - (ii) $G_\rho = \langle ST \rangle$ and $|G_\rho| = 6$.
   - (iii) $G_{\rho + 1} = \langle TS \rangle$ and $|G_{\rho+1}| = 6$.
   - (iv) If $z$ is none of $i$, $\rho$, $\rho + 1$, then $G_z = \{I_2, -I_2\}$.
5. (Stabilizers of all points) If $z \in \mathfrak{H}$, then $G_z$ is a finite set containing $I_2$ and $-I_2$, and there is a natural number $e_z$ with $|G_z| = 2e_z$. If $z$ is equivalent to $i$ then $e_z = 2$, if $z$ is equivalent to $\rho$ then $e_z = 3$, and $e_z = 1$ for all other points. The points $i$ and $\rho$ are not equivalent. If $z$ and $w$ are equivalent, then $e_z = e_w$. In this course $e_z$ is used in this sense.
:::

## 직관

$\mathbf{F}$의 두 세로 변은 $T$로 겹쳐지고, 아래쪽 원호는 $S$로 왼쪽 반과 오른쪽 반이 겹쳐집니다. 두 경우 모두 겹쳐지는 두 점은 허수축에 비춘 점입니다. (3)은 이것 말고는 $\mathbf{F}$ 안에서 겹쳐지는 점이 없다는 말입니다. 그래서 $\mathbf{F}$를 두 세로 변과 원호를 따라 붙이면 궤도마다 점이 하나인 도형이 됩니다.

원호를 반으로 접으면 접힌 자리인 $i$는 자기 자신과 겹쳐집니다. 모서리 $\rho$와 $\rho + 1$에서는 세로 변의 붙임과 원호의 붙임이 함께 일어납니다. 안정자가 큰 점이 이 두 종류뿐인 것은 이 그림과 맞습니다. $e_z$는 $z$를 그대로 두는 함수의 개수입니다. $\gamma$와 $-\gamma$가 같은 함수를 주므로 안정자의 원소의 개수를 $2$로 나눕니다.

(2)의 증명에서 $\mathbf{F}$의 조건 $|z| \ge 1$, $|\operatorname{Re} z| \le 1/2$은 기본 영역의 (3)을 거쳐 쓰입니다. $z$와 $\gamma \cdot z$가 둘 다 자기 궤도에서 가장 높은 점이므로 허수부가 같고, 그래서 $|cz + d| = 1$이라는 등식을 얻습니다.

## 증명

"작용 (n)"은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], "아랫줄 (n)"은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], "기본 영역 (n)"은 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 번호입니다.

:::idea
$z$와 $\gamma \cdot z$가 둘 다 $\mathbf{F}$의 점이면 두 점의 허수부가 같으므로 $|cz + d| = 1$이다. 이런 아랫줄은 몇 가지뿐이고, 아랫줄마다 $\gamma$는 왼쪽에 곱한 $T^n$을 빼면 정해진다.
:::

:::hint
허수부가 최대라는 말을 $z$에서 $\gamma \cdot z$로 갈 때와 거꾸로 갈 때 한 번씩 써 보라.
:::

:::hint
두 실수부가 모두 $-1/2$ 이상 $1/2$ 이하이면 $T^n$의 $n$은 어떤 값일 수 있는가?
:::

:::hint
$\rho$의 안정자에서는 아랫줄이 같은 두 원소가 서로 같다는 것을 보인다.
:::

:::proof
**1의 증명.** [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)와 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\exp(i\pi/3) = (1 + \sqrt{3}\,i)/2$이다. 이것을 $\sigma$라 하면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해
$$
\begin{aligned}
\rho = \sigma^2 &= \frac{1 - 3 + 2\sqrt{3}\,i}{4} \\
&= \frac{-1 + \sqrt{3}\,i}{2}
\end{aligned}
$$
이다. 따라서 $\rho + 1 = \sigma = -\overline{\rho}$이다. $\rho^2 = (1 - 3 - 2\sqrt{3}\,i)/4 = -1 - \rho$이므로 $\rho^2 + \rho + 1 = 0$이고, $\rho^3 - 1 = (\rho - 1)(\rho^2 + \rho + 1) = 0$이다. 두 점은 기본 영역 (1)에 나온 $\mathbf{F}$의 두 점이고, 절댓값의 제곱은 $\frac{1}{4} + \frac{3}{4} = 1$이다.

**2의 증명.** 기본 영역 (4)를 $z$와 $\gamma$에 쓰면 $\operatorname{Im}(\gamma \cdot z) \le \operatorname{Im} z$이고, $\gamma \cdot z$와 $\gamma^{-1}$에 쓰면 $\operatorname{Im} z \le \operatorname{Im}(\gamma \cdot z)$이다. 따라서 두 허수부는 같고, $\gamma$의 아랫줄을 $(c, d)$라 하면 작용 (2)에 의해 $|cz + d| = 1$이다. 기본 영역 (3)의 세 경우로 나눈다. $x = \operatorname{Re} z$라 하자.

*$c = 0$이고 $|d| = 1$인 경우.* 아랫줄 (5)에 의해 $\gamma = T^n$이거나 $\gamma = -T^n$인 정수 $n$이 있고, 작용 (5), (8)에 의해 $\gamma \cdot z = z + n$이다. $|x| \le 1/2$이고 $|x + n| \le 1/2$이므로 $|n| \le 1$이다. $n = 0$이면 $\gamma$는 $I_2$이거나 $-I_2$이다. $n = 1$이면 $x + 1 \le 1/2$에서 $x = -1/2$이고 (가)이다. $n = -1$이면 $x - 1 \ge -1/2$에서 $x = 1/2$이고 (나)이다.

*$|c| = 1$, $d = 0$이고 $|z| = 1$인 경우.* 아랫줄 (5)에 의해 $\gamma = T^nS$이거나 $\gamma = -T^nS$인 정수 $n$이 있고, $\gamma \cdot z = -1/z + n = -\overline{z} + n$이다. 이 점의 실수부는 $-x + n$이므로 $|n| \le 1$이다. $n = 0$이면 (다)이다. $n = 1$이면 $-x + 1 \le 1/2$에서 $x = 1/2$이고, $|z| = 1$이며 $\operatorname{Im} z > 0$이므로 $z = \rho + 1$이다. 이때 $\gamma \cdot z = -\overline{\rho + 1} + 1 = -\overline{\rho} = \rho + 1$이므로 (라)이다. $n = -1$이면 $-x - 1 \ge -1/2$에서 $x = -1/2$이고 $z = \rho$이며, $\gamma \cdot z = -\overline{\rho} - 1 = \rho$이므로 (라)이다.

*$|c| = |d| = 1$, $|z| = 1$이고 $x = -cd/2$인 경우.* $|x| = 1/2$이므로 $z \in \{\rho, \rho + 1\}$이고 $\operatorname{Im} z = \sqrt{3}/2$이다. $\gamma \cdot z$는 허수부가 $\sqrt{3}/2$인 $\mathbf{F}$의 점이므로 기본 영역 (1)에 의해 $\{\rho, \rho + 1\}$의 원소이다. 곧 (라)이다.

**3의 증명.** $z$와 $w$가 동치라 하고 $w = \gamma \cdot z$인 $\gamma \in G$를 잡자. $w \ne z$이므로 $\gamma$는 $I_2$도 $-I_2$도 아니다. (2)의 (가)에서는 $\operatorname{Re} z = -1/2$이므로 $z + 1 = -\overline{z}$이고, (나)에서는 $\operatorname{Re} z = 1/2$이므로 $z - 1 = -\overline{z}$이며, (다)에서는 $|z| = 1$이므로 $-1/z = -\overline{z}$이다. (라)에서는 $z$와 $w$가 $\rho$와 $\rho + 1$의 두 점이고 (1)에 의해 $w = -\overline{z}$이며 $|z| = 1$이다. 거꾸로 $w = -\overline{z}$라 하자. $\operatorname{Re} z = -1/2$이면 $w = T \cdot z$, $\operatorname{Re} z = 1/2$이면 $w = T^{-1} \cdot z$, $|z| = 1$이면 $w = S \cdot z$이다. 마지막 문장은 앞 문장에서 나온다.

**4의 증명.** 작용 (5)에 의해 모든 $z$에서 $I_2$, $-I_2 \in G_z$이다. $z \in \mathbf{F}$이고 $\gamma \in G_z$가 $I_2$도 $-I_2$도 아니라 하자. $\gamma \cdot z = z$이므로 (2)의 (가), (나)는 성립하지 않는다. (다)이면 $-1/z = z$, 곧 $z^2 = -1$이고 $z \in \mathfrak{H}$이므로 [[complex-field]]의 (5)에 의해 $z = i$이다. (라)이면 $z$는 $\rho$이거나 $\rho + 1$이다. 따라서 (iv)가 성립한다. $z = i$이면 $i \notin \{\rho, \rho + 1\}$이므로 $\gamma$는 $S$이거나 $-S$이고, $S \cdot i = -1/i = i$이다. $S^2 = -I_2$이고 $S^3 = -S$이므로 $G_i = \{I_2, S, -I_2, -S\} = \langle S \rangle$이고 원소는 $\operatorname{ord}(S) = 4$개이다.

$z = \rho$라 하자. $\rho^2 = -(\rho + 1)$이고 $\rho^3 = 1$이므로
$$
ST \cdot \rho = -\frac{1}{\rho + 1} = \frac{1}{\rho^2} = \rho
$$
이다. $G_\rho$는 부분군이므로 $\langle ST \rangle \subseteq G_\rho$이고, $\operatorname{ord}(ST) = 6$이므로 $\langle ST \rangle$의 원소는 $6$개이다([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)). 거꾸로 $\gamma \in G_\rho$의 아랫줄을 $(c, d)$라 하면 (2)의 증명과 같이 $|c\rho + d| = 1$이고, $\operatorname{Re} \rho = -1/2$이므로 기본 영역 (3)에 의해 $(c, d)$는
$$
\begin{gathered}
(0, 1),\ (0, -1),\ (1, 0), \\
(-1, 0),\ (1, 1),\ (-1, -1)
\end{gathered}
$$
가운데 하나이다. 아랫줄이 같은 두 원소 $\gamma$, $\gamma' \in G_\rho$는 아랫줄 (4)에 의해 $\gamma' = T^n\gamma$이고 $\rho = \gamma' \cdot \rho = \rho + n$이므로 $n = 0$이고 $\gamma' = \gamma$이다. 따라서 $|G_\rho| \le 6$이고 $G_\rho = \langle ST \rangle$이다.

$\rho + 1 = T \cdot \rho$이므로 [[stabilizer-and-fixed-points|안정자와 고정점]]의 (3)에 의해 $G_{\rho+1} = TG_\rho T^{-1}$이고 $|G_{\rho+1}| = 6$이다. $T(ST)^kT^{-1} = (TS)^k$이므로 $G_{\rho+1} = \langle TS \rangle$이다.

**5의 증명.** $z \in \mathfrak{H}$이면 기본 영역 (2)에 의해 $z$와 동치인 $w \in \mathbf{F}$가 있고, 안정자와 고정점의 (3)에 의해 $G_z$는 유한집합이고 $|G_z| = |G_w|$이다. 같은 까닭으로 동치인 두 점의 안정자는 원소의 개수가 같다. (4)에 의해 $|G_w|$는 $w = i$이면 $4$, $w$가 $\rho$나 $\rho + 1$이면 $6$, 그 밖에는 $2$이다. $|G_i| \ne |G_\rho|$이므로 $i$와 $\rho$는 동치가 아니다. $\rho + 1$은 $\rho$와 동치이므로, $z$가 $i$와도 $\rho$와도 동치가 아니면 $w$는 $i$, $\rho$, $\rho + 1$이 아니고 $|G_z| = 2$이다.
:::

## 예시와 반례

:::example[$\rho$를 $\rho + 1$로 보내는 원소]
$T \cdot \rho = \rho + 1$이고 $S \cdot \rho = -1/\rho = -\overline{\rho} = \rho + 1$이므로 $T$와 $S$가 모두 이런 원소입니다. $z = \rho$에서는 (2)의 (가), (다), (라)가 겹칩니다. [[stabilizer-and-fixed-points|안정자와 고정점]]의 (2)에 의해 이런 원소 전체는 $TG_\rho$이고, 원소는 $T$, $S$, $TST$와 그 부호를 바꾼 것의 여섯 개입니다.
:::

:::example[원호 위의 $z = \dfrac{5 + 12i}{13}$]
$|z| = 1$이고 $5/13 < 1/2$이므로 $z \in \mathbf{F}$입니다. (3)에 의해 $\mathbf{F}$ 안에서 $z$와 동치인 다른 점은 $-\overline{z} = \dfrac{-5 + 12i}{13}$ 하나이고, $S$가 두 점을 서로 옮깁니다. $z$는 $i$도 $\rho + 1$도 아니므로 $G_z = \{I_2, -I_2\}$입니다.
:::

:::counterexample[허수부가 같고 허수축에 대칭이지만 동치가 아닌 두 점]
$z = \dfrac{1}{4} + 2i$와 $-\overline{z} = -\dfrac{1}{4} + 2i$는 둘 다 $\mathbf{F}$의 점입니다. 그러나 $|\operatorname{Re} z| < 1/2$이고 $|z| > 1$이므로 (3)에 의해 동치가 아닙니다. (3)에서 경계에 있다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\dfrac{i - 1}{2}$의 안정자는 원소가 몇 개인가?]
이 점은 $(ST) \cdot i = -\dfrac{1}{i + 1} = \dfrac{-1 + i}{2}$이므로 $i$와 동치입니다. (5)에 의해 $e_z = 2$이고 안정자의 원소는 $4$개입니다. 이 점은 $|z|^2 = 1/2 < 1$이라 $\mathbf{F}$의 점이 아니지만, (5)는 $\mathfrak{H}$의 모든 점에 대한 말입니다.
:::

:::check[안정자가 $\{I_2, -I_2\}$보다 큰 $\mathbf{F}$의 점은 모두 원 $|z| = 1$ 위에 있는가?]
그렇습니다. (4)에 의해 그런 점은 $i$, $\rho$, $\rho + 1$뿐이고 셋 다 절댓값이 $1$입니다. 거꾸로 원 위의 $\mathbf{F}$의 점이 모두 그런 것은 아닙니다. $\dfrac{5 + 12i}{13}$의 안정자는 $\{I_2, -I_2\}$입니다.
:::
