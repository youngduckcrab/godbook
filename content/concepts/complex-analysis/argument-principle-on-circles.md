---
title: 원 위의 편각 원리
title_en: Argument Principle on Circles
aliases: [편각 원리, 원 경로의 편각 원리, argument principle]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 정칙함수 f 에서 닫힌 공 C(a, r) 가 G 에 들고 원 |z − a| = r 위에서 f 가 0 이 아니면, 원 경로 γ_{a,r} 위의 로그 도함수 f′/f 의 적분을 2πi 로 나눈 것은 열린 공 B(a, r) 에 있는 f 의 중복도로 센 영점의 개수이다. 정칙함수 h 를 곱한 h f′/f 의 적분은 영점에서의 h 의 값에 중복도를 곱해 더한 것을 준다. 증명은 원 위의 유수 정리와 로그 도함수의 유수이다."
requires: [number-of-zeros-in-a-disk, primitive-and-path-integral, adding-or-removing-an-element, residue-theorem-on-circles, residue-of-logarithmic-derivative, residue, isolated-singularity, zeros-of-holomorphic-functions, finitely-many-zeros-in-a-closed-disk, holomorphic-derivatives-and-cauchy-estimates, cauchy-integral-formula, path-in-the-complex-plane, path-integral, complex-finite-sum, complex-derivative, complex-derivative-rules, open-ball-is-open, open-sets-of-a-metric-space, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-polynomial-function, definition-of-pi]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.1 소절 The argument principle, Theorem 5.4.1 과 그 증명, 그 뒤 문단 (pp.136–138); 5.4.3 소절, Theorem 5.4.6 의 증명 뒤 문단 (p.142)"
    checked: original
    note: "출처 Theorem 5.4.1(p.136)은 열린집합 U 에서 0 과 호몰로그인 사이클 Γ 와 Γ 위에 영점도 극도 없는 유리형 함수 f 에 대해 (2πi)⁻¹∫_Γ f′/f 가 영점의 감는 수의 합에서 극의 감는 수의 합을 뺀 것이라고 진술하고, 'Furthermore' 로 정칙함수 h 를 곱한 h f′/f 의 적분을 진술한다. 이 항목은 Γ 를 원 경로 γ_{a,r} 로, f 를 정칙함수로 좁혀 극이 없는 꼴만 싣는다. 출처의 증명(p.137)은 h f′/f 에 유수 정리를 쓰고 유수를 m h(0) 으로 계산한다. 이 항목의 증명도 같은 길이며, 유수는 로그 도함수의 유수 항목에서 가져온다. 직관의 '편각'이라는 이름의 유래는 출처 p.137 이 적는 것(f′/f 의 원시함수가 log f 이고 적분이 편각의 변화를 잰다)이다. 출처는 열린집합 안의 영점과 극이 가산 무한 개일 수 있지만 n(Γ; z) ≠ 0 인 것은 유한 개뿐이라고 하고(pp.136–137, 그 증명은 연습문제 5.4.1, p.138), 영점과 극을 유한 개만 품는 조금 더 작은 U 를 찾을 수 있다고 적는다(p.137, 연습문제 5.4.2). 이 항목은 닫힌 원판 안의 영점의 유한성과 열린집합 G″ 로 이를 다룬다. 이 쪽 뒤의 문단(p.138)은 h(z) = z^k 로 영점의 거듭제곱합을 얻는 것과 단순 영점 z_0 하나만 있으면 (2πi)⁻¹∫ z f′/f = z_0 이라는 것을 적는다. 예시 '영점의 합을 주는 h' 는 이 문단과 같은 발상이다. 반례 '중복도 3 인 영점 하나'는 p.136 의 '중복도 m 인 영점은 m 번 되풀이해 적는다'와 같은 발상이다. 확인 질문 '$z$에서의 값이 $z^2 - 4$인 정함수에서, 원 $\\gamma_{0,r}$ 위의 (2)의 적분은 반지름 $r$이 $1$, $3$, $2$일 때 각각 무엇인가?'의 반지름 2 의 경우는 p.142 의 문단이 f 가 Γ 위에서 0 이 아니어야 한다며 z − 1 과 단위원을 드는 것과 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, 로그 도함수의 식, source/sec_argprinc.ptx:28–67; Theorem argprinc 와 그 증명, source/sec_argprinc.ptx:96–160; 9장 연습문제, source/exercises-chap9.ptx:385–405"
    checked: original
    note: "출처 Theorem argprinc(96–121줄)는 영역 G 의 유리형 함수 f 와 G 에서 0 과 호모토픽한 양의 방향의 단순 닫힌 조각마다 매끄러운 경로 γ 에 대해 (2πi)⁻¹∫_γ f′/f = Z(f, γ) − P(f, γ) 를 진술하고, 그 각주(97–102줄)는 이름이 적분을 γ 를 따라가는 f(z) 의 편각의 변화로 읽는 데서 온다고 적는다. 출처의 증명(122–160줄)은 경로 안의 영점과 극이 유한 개임을 'meditate' 하라고 하고, G 를 줄여 경로 밖의 영점과 극을 없앤 뒤 로그 도함수의 식과 코시 정리를 쓴다. 그 식(48–67줄, 영점 z_k 의 중복도 n_k 에서 f′/f = n_1/(z − z_1) + ⋯ + n_j/(z − z_j) + g′/g)은 직관의 식과 같은 꼴이다. 연습문제(385–405줄)는 정칙함수 g 를 곱한 g f′/f 의 적분이 영점에서의 g 의 값의 합에서 극에서의 값의 합을 뺀 것이라는 것을 묻는다. 이 항목의 (3)이 극이 없는 원 경로에서 그 꼴이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
중복도로 센 영점의 개수 $N(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이고, 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 원 경로 $\gamma_{a,r}$와 그 상은 [[path-in-the-complex-plane|경로]]의 (3)의 것이고, "상 위에서 연속"과 경로 적분은 [[path-integral|경로 적분]]의 것이며, 복소수의 유한 합은 [[complex-finite-sum]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]]의 것이다. 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이며, $a$는 복소수, $r$은 양의 실수이고 $C(a, r) \subseteq G$이다. 또 $|z - a| = r$인 모든 복소수 $z$에서 $f(z) \ne 0$이라 하자.

1. (뜻이 있다)
   - (i) $C(a, r)$에 있는 $f$의 영점마다 영점의 분류의 (나)가 성립한다. 따라서 $N(f; a, r)$가 정해진다.
   - (ii) $G_f = \{z \in G : f(z) \ne 0\}$은 열린집합이고 $\gamma_{a,r}$의 상은 $G_f$의 부분집합이다. 정칙함수 $h : G \to \mathbb{C}$마다 $z$에서의 값이 $h(z) f'(z)/f(z)$인 함수 $G_f \to \mathbb{C}$는 정칙함수이고, 따라서 $\gamma_{a,r}$의 상 위에서 연속이다. 아래에서 $f'/f$와 $h f'/f$는 이 함수 $G_f \to \mathbb{C}$를 뜻한다($h$가 값이 $1$인 상수함수이면 $f'/f$).
2. (**편각 원리**)
   $$
   \frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{f'(z)}{f(z)}\,dz = N(f; a, r)
   $$
   이다. 오른쪽은 $0$ 이상인 정수를 복소수 자리에 쓴 것이다.
3. (**곱한 함수의 값**) $h : G \to \mathbb{C}$가 정칙함수라 하자. $B(a, r)$에 있는 $f$의 영점을 서로 다르게 늘어놓은 아무 열 $z_1, \dots, z_n$($n$은 $0$ 이상인 정수)에서 $z_k$의 중복도를 $m_k$라 하면
   $$
   \begin{aligned}
   &\frac{1}{2\pi i} \int_{\gamma_{a,r}} h(z) \frac{f'(z)}{f(z)}\,dz \\
   &\quad = \sum_{k=1}^{n} m_k\, h(z_k)
   \end{aligned}
   $$
   이다. $n = 0$이면 오른쪽은 $0$이다.
:::

:::english
The number of zeros counted with multiplicity $N(f; a, r)$ is that of the entry on the number of zeros in a disk, and zeros and their multiplicities are those of the entry on zeros of holomorphic functions. Circle paths $\gamma_{a,r}$ and their images are those of (3) of the entry on paths, "continuous on the image" and path integrals are those of the entry on path integrals, and finite sums of complex numbers are those of the entry on finite complex sums. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers are those of the entry on the field of complex numbers, and the modulus is that of the entry on the modulus of a complex number. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions and derivatives $f'$ are those of the entry on the complex derivative. The number $\pi$ is that of the entry on pi.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $f : G \to \mathbb{C}$ is a holomorphic function, $a$ is a complex number, $r$ is a positive real number, and $C(a, r) \subseteq G$. Suppose moreover that $f(z) \ne 0$ for every complex number $z$ with $|z - a| = r$.

1. (The objects make sense)
   - (i) Alternative (나) of the classification of zeros holds at every zero of $f$ in $C(a, r)$. Hence $N(f; a, r)$ is defined.
   - (ii) $G_f = \{z \in G : f(z) \ne 0\}$ is an open set, and the image of $\gamma_{a,r}$ is a subset of $G_f$. For every holomorphic function $h : G \to \mathbb{C}$, the function $G_f \to \mathbb{C}$ whose value at $z$ is $h(z) f'(z)/f(z)$ is holomorphic, and hence continuous on the image of $\gamma_{a,r}$. Below, $f'/f$ and $h f'/f$ denote this function $G_f \to \mathbb{C}$ ($f'/f$ when $h$ is the constant function with value $1$).
2. (**Argument principle**)
   $$
   \frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{f'(z)}{f(z)}\,dz = N(f; a, r).
   $$
   The right side is a nonnegative integer written in place of a complex number.
3. (**Value of the multiplied function**) Let $h : G \to \mathbb{C}$ be a holomorphic function. For any listing $z_1, \dots, z_n$ without repetition of the zeros of $f$ in $B(a, r)$ ($n$ a nonnegative integer), with $m_k$ the multiplicity of $z_k$,
   $$
   \begin{aligned}
   &\frac{1}{2\pi i} \int_{\gamma_{a,r}} h(z) \frac{f'(z)}{f(z)}\,dz \\
   &\quad = \sum_{k=1}^{n} m_k\, h(z_k)
   \end{aligned}.
   $$
   If $n = 0$, the right side is $0$.
:::

## 직관

$f'/f$는 $f$의 로그 도함수입니다. $f$가 $z_k$에서 중복도 $m_k$인 영점을 가지면 그 근처에서 $f(z) = (z - z_k)^{m_k} g(z)$이고 $g(z_k) \ne 0$이므로
$$
\frac{f'(z)}{f(z)} = \frac{m_k}{z - z_k} + \frac{g'(z)}{g(z)}
$$
입니다. 오른쪽의 둘째 항은 $z_k$ 근처에서 정칙이므로 $f'/f$의 $z_k$에서의 유수는 $m_k$입니다. 원 위의 유수 정리는 원 안의 유수를 모두 더해 $2\pi i$를 곱한 것이 적분이라고 하므로, 적분을 $2\pi i$로 나누면 원 안의 영점을 중복도로 센 개수가 나옵니다.

"편각"이라는 이름은 $f'/f$의 원시함수가 (어디서나 정해지지는 않지만) $\log f$라는 데서 옵니다. 원을 한 바퀴 돌며 $\log f$의 허수부, 곧 $f$의 편각이 얼마나 늘었는지를 적분이 잽니다. 이 항목은 그 해석을 쓰지 않고 유수만으로 증명합니다.

원 위에 영점이 없다는 가정은 적분이 뜻을 갖기 위한 것입니다. 원 위에 영점이 있으면 $f'/f$가 원의 한 점에서 정해지지 않습니다. 또 $f$가 원 위의 한 점에서 $0$이 아니므로 $C(a, r)$의 영점마다 중복도가 정해지고, 그래서 $N(f; a, r)$를 쓸 수 있습니다.

## 증명

:::idea
원의 조금 바깥까지 넓힌 열린집합 $G''$에서, $f$의 영점은 원 안의 유한 개 $z_1, \dots, z_n$뿐이도록 잡습니다. $G''$에서 그 점들을 뺀 곳에서 $h f'/f$는 정칙이므로 원 위의 유수 정리를 쓰고, 각 $z_k$에서의 유수 $m_k h(z_k)$는 로그 도함수의 유수에서 가져옵니다.
:::

:::hint
원의 바깥쪽에 있는 영점을 피하려면 $G$ 대신 $(B(a, R) \cap G_f) \cup B(a, r)$를 씁니다. 여기서 $R$은 $B(a, R) \subseteq G$인 $r$보다 큰 수입니다.
:::

:::proof
$K = \{z \in \mathbb{C} : |z - a| = r\}$로 둡니다. [[path-in-the-complex-plane|경로]]의 (3)에 의해 $K$는 $\gamma_{a,r}$의 상입니다. 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것입니다.

**(1)의 증명.** (i) $w = a + r$은 $|w - a| = r$이므로 가정에 의해 $f(w) \ne 0$입니다. [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (2)의 (ii)에 의해 $C(a, r)$의 영점마다 (나)가 성립하고, 따라서 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 가정이 성립합니다.

(ii) [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)를 그 $f$를 $f'$으로, $g$를 $f$로 두고 씁니다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 정칙함수이므로, $G_f$는 열린집합이고 $f'|_{G_f} / f|_{G_f}$는 정칙함수입니다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $h|_{G_f}$도 정칙함수이고, 복소 미분의 법칙의 (2)에 의해 그 곱인 $h f'/f$는 정칙함수입니다. 미분가능한 함수는 연속이므로(복소 미분의 (3)) $K$ 위에서 연속입니다. 가정에 의해 $K$의 점에서 $f$는 $0$이 아니고 $K \subseteq C(a, r) \subseteq G$이므로 $K \subseteq G_f$입니다.

**(3)의 증명.** 원판 안의 영점의 개수의 (1)에 의해 $B(a, r)$에 있는 $f$의 영점 전체의 집합은 유한집합이고, $z_1, \dots, z_n$을 그 원소를 서로 다르게 늘어놓은 열, $m_k$를 $z_k$의 중복도라 하고 $Z = \{z_1, \dots, z_n\}$으로 둡니다.

[[cauchy-integral-formula|코시 적분 공식]]의 (1)에 의해 $r < R$이고 $B(a, R) \subseteq G$인 실수 $R$이 있습니다. 이제
$$
G'' = (B(a, R) \cap G_f) \cup B(a, r)
$$
로 둡니다(이 증명 안의 이름).

- $G''$는 열린집합입니다. [[open-ball-is-open|열린 공은 열린집합]]이므로 $B(a, R)$와 $B(a, r)$는 열린집합이고, [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 $B(a, R) \cap G_f$가, 그 (2)를 집합족 $\{B(a, R) \cap G_f,\ B(a, r)\}$에 써서 $G''$가 열린집합입니다.
- $C(a, r) \subseteq G'' \subseteq G$입니다. $B(a, R) \subseteq G$, $B(a, r) \subseteq C(a, r) \subseteq G$이므로 $G'' \subseteq G$입니다. $z \in C(a, r)$에서 $|z - a| < r$이면 $z \in B(a, r)$이고, $|z - a| = r$이면 $z \in K \subseteq G_f$이고 $|z - a| = r < R$이므로 $z \in B(a, R) \cap G_f$입니다.
- $Z \subseteq B(a, r) \subseteq G''$이고 $G'' - Z = G'' \cap G_f$입니다. $z \in G''$에서 $f(z) = 0$이면 $z \notin G_f$이므로 $z \in B(a, r)$이고, 따라서 $z \in Z$입니다. 거꾸로 $Z$의 점에서 $f$는 $0$입니다.

$z \in G'' - Z$에서의 값이 $h(z) f'(z)/f(z)$인 함수를 $\varphi : G'' - Z \to \mathbb{C}$로 둡니다. $G'' - Z = G'' \cap G_f$는 열린집합이고 $\varphi$는 (1)의 (ii)의 정칙함수 $h f'/f$를 이 열린 부분집합으로 제한한 것이므로, 복소 미분의 (4)의 (i)에 의해 정칙함수입니다. [[residue-theorem-on-circles|원 위의 유수 정리]]의 (1)을 $G$를 $G''$로, $f$를 $\varphi$로 두고 쓰면 $K \subseteq G'' - Z$이고
$$
\int_{\gamma_{a,r}} \varphi = 2\pi i \sum_{k=1}^{n} \operatorname{Res}(\varphi, z_k)
$$
입니다. $K$의 모든 점에서 $\varphi$와 $h f'/f$는 같은 값을 가지므로 [[path-integral|경로 적분]]의 (1)에 의해 왼쪽은 $\int_{\gamma_{a,r}} h f'/f$와 같습니다.

**유수의 계산.** $1 \le k \le n$인 $k$를 고정하고 $U = G'' - (Z - \{z_k\})$로 둡니다. [[isolated-singularity|고립 특이점]]의 (6)에 의해 $U$는 $z_k$를 원소로 갖는 열린집합이고 $U - \{z_k\} = G'' - Z$이며, [[residue|유수]]의 정의에 의해 $\operatorname{Res}(\varphi, z_k)$는 $\varphi$를 $U - \{z_k\} \to \mathbb{C}$로 본 유수입니다.

$z_k$에서 (나)가 성립하므로 정칙함수 $g : G \to \mathbb{C}$가 있어 $g(z_k) \ne 0$이고 $G$의 모든 $z$에서 $f(z) = (z - z_k)^{m_k} g(z)$입니다. 제한 $f|_{G''}$, $g|_{G''}$, $h|_{G''}$는 복소 미분의 (4)의 (i)에 의해 정칙함수이고 그 도함수는 $f'$, $g'$, $h'$의 제한이며, $G''$의 모든 $z$에서 $f|_{G''}(z) = (z - z_k)^{m_k} g|_{G''}(z)$이므로 $z_k$는 (나)가 성립하는 $f|_{G''}$의 영점이고 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)에 의해 그 중복도는 $m_k$입니다. 또 $U$는 열린집합이고 $z_k \in U \subseteq G''$이며, $U - \{z_k\} = G'' - Z$의 모든 점에서 $f$는 $0$이 아닙니다. [[residue-of-logarithmic-derivative|로그 도함수의 유수]]의 (1)의 (iii)을 $G$를 $G''$로, $f$, $h$를 $f|_{G''}$, $h|_{G''}$로, $a$를 $z_k$로 두고 쓰면, $z \in U - \{z_k\}$에서의 값이 $h(z) f'(z)/f(z)$인 함수, 곧 $U - \{z_k\} \to \mathbb{C}$로 본 $\varphi$의 유수는 $m_k h(z_k)$입니다. 따라서 $\operatorname{Res}(\varphi, z_k) = m_k h(z_k)$입니다.

두 식을 합치고 양변을 $2\pi i \ne 0$으로 나누면 (3)을 얻습니다. $n = 0$이면 원 위의 유수 정리의 (1)에서 오른쪽이 $0$입니다.

**(2)의 증명.** (3)에서 $h$를 값이 $1$인 상수함수로 두면(복소 미분의 (5)에 의해 정칙함수) 오른쪽은 $\sum_{k=1}^{n} m_k$를 복소수의 합으로 계산한 것입니다. [[complex-finite-sum]]의 (6)에 의해 이것은 실수의 유한 합 $\sum_{k=1}^{n} m_k$를 복소수 자리에 쓴 것과 같고, 원판 안의 영점의 개수의 (1)에 의해 그 합은 $N(f; a, r)$입니다.
:::

## 예시와 반례

:::example[영점의 합을 주는 h]
$z$에서의 값이 $f(z) = z^3 - 2z^2 = z^2 (z - 2)$인 함수 $f : \mathbb{C} \to \mathbb{C}$는 [[complex-polynomial-function|복소 다항함수]]이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 정함수이고, 영점은 $0$과 $2$뿐입니다. $0$에서는 $g(z) = z - 2$, $g(0) = -2 \ne 0$이므로 중복도가 $2$이고, $2$에서는 $g(z) = z^2$, $g(2) = 4 \ne 0$이므로([[power-of-a-complex-number]]) 중복도가 $1$입니다.

- 반지름 $3$: $|z| = 3$이면 $z \ne 0$, $z \ne 2$이므로 원 위에 영점이 없습니다. (2)에 의해 $(2\pi i)^{-1} \int_{\gamma_{0,3}} f'/f = N(f; 0, 3)$이고 $N(f; 0, 3) = 2 + 1 = 3$입니다. (3)에서 $h(z) = z$로 두면 $2 \cdot 0 + 1 \cdot 2 = 2$, $h(z) = z^2$으로 두면 $2 \cdot 0 + 1 \cdot 4 = 4$입니다.
- 반지름 $1$: $B(0, 1)$의 영점은 $0$ 하나이므로 $N(f; 0, 1) = 2$이고, $h(z) = z$이면 $(2\pi i)^{-1} \int_{\gamma_{0,1}} z f'(z)/f(z)\,dz$는 $2 \cdot 0 = 0$입니다.

$h(z) = z$로 두면 원 안의 영점을 중복도만큼 되풀이해 더한 값이 나오므로, 원 안에 단순 영점이 하나뿐이면 이 적분이 그 영점 자체입니다.
:::

:::counterexample[중복도 3 인 영점 하나]
$z$에서의 값이 $z^3$인 정함수 $f$와 $a = 0$, $r = 1$을 봅시다. $0$에서 $z^3 = (z - 0)^3 \cdot 1$이므로 $0$은 중복도 $3$인 영점이고, 원 위에 영점이 없으므로 (2)에 의해 적분을 $2\pi i$로 나누면 $N(f; 0, 1) = 3$입니다. 실제로 $z \ne 0$에서 $f'(z)/f(z) = 3z^2/z^3 = 3/z$입니다. 그러나 $B(0, 1)$에 있는 서로 다른 영점은 $0$ 하나뿐입니다. 편각 원리가 세는 것은 서로 다른 영점의 개수가 아니라 중복도로 센 개수입니다.
:::

## 확인 질문

:::check[$z$에서의 값이 $z^2 - 4$인 정함수에서, 원 $\gamma_{0,r}$ 위의 (2)의 적분은 반지름 $r$이 $1$, $3$, $2$일 때 각각 무엇인가?]
영점은 $2$와 $-2$이고 중복도는 모두 $1$입니다($z^2 - 4 = (z - 2)(z + 2)$이고 남은 인수의 값이 $4$, $-4$). 반지름 $1$에서는 원 안에 영점이 없으므로 $0$, 반지름 $3$에서는 둘 다 원 안에 있으므로 $2$입니다. 반지름 $2$에서는 $2$와 $-2$가 원 $|z| = 2$ 위에 있으므로 가정이 성립하지 않고, $f'/f$가 원 위의 두 점에서 정해지지 않아 이 항목은 아무것도 말하지 않습니다.
:::

:::check[(3)에서 $h$가 $B(a, r)$의 모든 영점에서 $0$이면 적분은 무엇인가?]
오른쪽의 모든 항 $m_k h(z_k)$가 $0$이므로 적분은 $0$입니다. 예컨대 $h = f$로 두면 $h f'/f$는 $G_f$ 위에서 $f'$과 같고, 적분이 $0$이라는 것은 $G_f$ 위에서 $f'$에 복소 원시함수 $f|_{G_f}$가 있다는 것([[primitive-and-path-integral|원시함수와 경로 적분]]의 (3))과도 맞습니다.
:::
