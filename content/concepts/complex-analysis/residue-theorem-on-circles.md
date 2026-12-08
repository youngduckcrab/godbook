---
title: 원 위의 유수 정리
title_en: Residue Theorem on Circles
aliases: [원 경로의 유수 정리, residue theorem for circles]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "G 가 열린집합이고 닫힌 공 C(a, r) 가 G 에 들며, f 가 G 에서 열린 공 B(a, r) 의 서로 다른 점 z_1, …, z_n 을 뺀 집합 위의 정칙함수이면, 원 경로 γ_{a,r} 위의 f 의 적분은 2πi 와 유수 Res(f, z_k) 의 합의 곱이다. f 가 원 밖에도 특이점을 유한 개 가지면, 그 점들이 원 위에 없는 한 원 안의 특이점의 유수만 더한다. 증명은 원을 품는 조금 큰 열린 공에 별 모양 열린집합의 유수 정리를 쓴다."
requires: [residue-theorem-for-star-shaped-sets, cauchy-theorem-for-star-shaped-sets, metric-space-is-hausdorff, open-sets-of-a-metric-space, residue, isolated-singularity, cauchy-integral-formula, star-shaped-open-set, integrals-over-circles, path-in-the-complex-plane, path-integral, complex-finite-sum, finite-set, subset-of-finite-set, complex-derivative, computing-residues, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, definition-of-pi]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Theorem 5.3.2 와 증명, Figure 5.1 (p.132); Example 5.3.7 (p.135)"
    checked: original
    note: "출처 Theorem 5.3.2(p.132)는 U 가 열린집합, S ⊂ U 가 유한집합, Γ 가 U \\ S 의 순환으로서 U 에서 0 과 호몰로지이고 f : U \\ S → ℂ 가 정칙이면 (2πi)^{−1}∫_Γ f = Σ_{p∈S} n(Γ; p) Res(f; p) 라는 것이다. 증명은 S 의 점마다 서로 만나지 않는 닫힌 원판을 잡고 순환 Λ = Γ − Σ n(Γ; w_j) ∂Δ_{r_j}(w_j) 에 호몰로지판 코시 정리(Theorem 4.2.3)를 쓴 뒤, 작은 원 위의 적분을 로랑 급수의 c_{−1} 항으로 읽는다. 이 항목은 Γ 가 원 경로 하나인 경우이고, n(Γ; p) 는 p 가 원 안에 있으면 1, 밖에 있으면 0 이다. 출처는 원 경로의 경우를 따로 진술하지 않는다. 출처는 Example 5.3.7(p.135)에서 1/(z² + 2cz + 1)(c > 1)의 두 단순극 가운데 단위원 안의 것의 유수만으로 ∂𝔻 위의 적분을 구한다. (2)와 예시 '원 밖에 특이점이 하나 있는 함수' 는 같은 계산이다."
  - ref: beck-first-course-complex-analysis
    loc: "Residues 절, Theorem residuethm, source/sec_residues.ptx:41–57; Laurent Series 절, Example ex_expoversin, source/sec_LaurentSeries.ptx:378–447; 9장 연습문제, Exercise ex_9_2, source/exercises-chap9.ptx:72–138; 5장 연습문제, Exercise ex_5_1, source/exercises-chap5.ptx:102–201; 9장 연습문제, source/exercises-chap9.ptx:194–244"
    checked: original
    note: "출처 Theorem residuethm(41–57줄)은 양의 방향의 단순 닫힌 조각마다 매끄러운 경로 γ 가 G 에서 0 과 호모토픽일 때 ∫_γ f = 2πi Σ_k Res_{z=z_k}(f(z))(합은 γ 안의 특이점에 대한 것)라는 것이다. 원 경로 C[a, r] 는 그런 경로이고, 'γ 안'은 열린 원판 안이다. Laurent Series 절의 Example ex_expoversin(378–447줄)은 ∫_{C[2,3]} exp(z)/sin(z) dz 를 원 C[0, 1] 과 C[π, 1] 위의 적분으로 나눠 계산하는데, 원 안에 특이점이 둘 있는 원 위의 적분을 각 특이점의 유수로 구한다는 점에서 (1)과 같은 계산이다. 9장 연습문제 ex_9_2(72–138줄)는 C[0, 3] 위의 여섯 적분을 구하게 하는데, 그 가운데 ∫ dz/((z + 4)(z² + 1)) = −2πi/17 은 원 밖의 극 −4 를 빼고 원 안의 극의 유수만 더하는 계산으로 (2)의 경우이다. 예시 '원 밖에 특이점이 하나 있는 함수'는 이 적분과 같은 발상이다. 같은 함수 1/((z + 4)(z² + 1)) 은 5장 연습문제 ex_5_1(exercises-chap5.ptx:102–201)에서도 C[0, 3] 위에서 적분하게 하는 함수의 하나이다. 9장 연습문제(194–244줄)도 ∫_{C[i−1,1]} dz/(z⁴ + 4), ∫_{C[i,2]} dz/(z(z² + z − 2)), ∫_{C[0,2]} exp(z)/(z³ + z) dz 처럼 원 위의 적분을 유수로 구하게 한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
유수 $\operatorname{Res}$와 유한 개의 점을 뺀 집합에서의 유수는 [[residue|유수]]의 것이고, 고립 특이점은 [[isolated-singularity|고립 특이점]]의 것이다. 원 경로 $\gamma_{a,r}$와 그 상은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]]의 것이고, 복소수의 유한 합은 [[complex-finite-sum]], 유한집합은 [[finite-set]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, R)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고, $a$는 복소수, $r$은 양의 실수이며 $C(a, r) \subseteq G$이다.

1. (**원 위의 유수 정리**) $n$을 $0$ 이상인 정수, $z_1, \dots, z_n$을 $B(a, r)$의 서로 다른 점이라 하고 $Z = \{z_1, \dots, z_n\}$으로 두자($n = 0$이면 $Z = \emptyset$). $f : G - Z \to \mathbb{C}$가 정칙함수이면 $\gamma_{a,r}$의 상은 $G - Z$의 부분집합이고
   $$
   \int_{\gamma_{a,r}} f = 2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, z_k)
   $$
   이다. $n = 0$이면 오른쪽은 $0$이다.
2. (**원 밖의 특이점이 있을 때**) $Z \subseteq G$가 유한집합이고 $|z - a| \ne r$인 모든 $z \in Z$에서, 곧 $Z$의 어느 점도 원 $\{z \in \mathbb{C} : |z - a| = r\}$ 위에 없다고 하자. $f : G - Z \to \mathbb{C}$가 정칙함수이면 $Z \cap B(a, r)$는 유한집합이고, 그 원소를 서로 다르게 늘어놓은 아무 열 $w_1, \dots, w_m$($m$은 $0$ 이상인 정수)에서 $\gamma_{a,r}$의 상은 $G - Z$의 부분집합이며
   $$
   \int_{\gamma_{a,r}} f = 2\pi i \sum_{j=1}^{m} \operatorname{Res}(f, w_j)
   $$
   이다. 여기서 $\operatorname{Res}(f, w_j)$는 [[residue|유수]]의 유한 개의 점을 뺀 집합에서의 유수, 곧 $f$를 $G - (Z - \{w_j\})$에서 $w_j$를 뺀 집합 위의 함수로 본 유수이다.
:::

:::english
Residues $\operatorname{Res}$ and residues on a set with finitely many points removed are those of the entry on residues, and isolated singularities are those of the entry on isolated singularities. Circle paths $\gamma_{a,r}$ and their images are those of the entry on paths, path integrals those of the entry on path integrals, finite sums of complex numbers those of the entry on complex finite sums, and finite sets those of the entry on finite sets. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in place of complex numbers those of the entry on the field of complex numbers, and absolute values those of the entry on the modulus of a complex number. The metric of $\mathbb{C}$, open balls $B(a, R)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a$ is a complex number, $r$ is a positive real number, and $C(a, r) \subseteq G$.

1. (**Residue theorem on circles**) Let $n$ be a nonnegative integer, let $z_1, \dots, z_n$ be distinct points of $B(a, r)$, and put $Z = \{z_1, \dots, z_n\}$ ($Z = \emptyset$ if $n = 0$). If $f : G - Z \to \mathbb{C}$ is a holomorphic function, then the image of $\gamma_{a,r}$ is a subset of $G - Z$ and
   $$
   \int_{\gamma_{a,r}} f = 2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, z_k).
   $$
   If $n = 0$, the right side is $0$.
2. (**With singularities outside the circle**) Let $Z \subseteq G$ be a finite set with $|z - a| \ne r$ for all $z \in Z$; that is, no point of $Z$ lies on the circle $\{z \in \mathbb{C} : |z - a| = r\}$. If $f : G - Z \to \mathbb{C}$ is a holomorphic function, then $Z \cap B(a, r)$ is a finite set, and for any listing $w_1, \dots, w_m$ of its elements without repetition ($m$ a nonnegative integer), the image of $\gamma_{a,r}$ is a subset of $G - Z$ and
   $$
   \int_{\gamma_{a,r}} f = 2\pi i \sum_{j=1}^{m} \operatorname{Res}(f, w_j).
   $$
   Here $\operatorname{Res}(f, w_j)$ is the residue on a set with finitely many points removed of the entry on residues; that is, the residue of $f$ regarded as a function on $G - (Z - \{w_j\})$ with $w_j$ removed.
:::

## 직관

[[residue-theorem-for-star-shaped-sets|별 모양 열린집합의 유수 정리]]는 $\int_\Gamma f$를 유수와 $\int_\Gamma (z - z_k)^{-1}\,dz$의 곱의 합으로 줍니다. 경로가 원 $\gamma_{a,r}$이면 [[integrals-over-circles|원 위의 적분]]에 의해 그 적분은 $z_k$가 원 안에 있으면 $2\pi i$, 원 밖에 있으면 $0$입니다. 그래서 "원 안의 특이점의 유수를 더해 $2\pi i$를 곱한다"는 익숙한 꼴이 됩니다.

남은 일은 별 모양 열린집합을 마련하는 것입니다. $G$ 자체는 별 모양이 아닐 수 있지만, 닫힌 공 $C(a, r)$가 $G$에 들면 그것을 품는 조금 더 큰 열린 공 $B(a, R)$도 $G$에 들고, 열린 공은 중심에 대해 별 모양입니다. 유수는 특이점 근처의 값만으로 정해지므로 $f$를 $B(a, R)$로 줄여도 유수는 그대로입니다.

(2)는 원 밖의 특이점을 아예 정의역에서 지워 버리는 것입니다. $G$에서 원 밖의 특이점을 뺀 집합 $G'$도 열린집합이고 $C(a, r)$를 품으므로, $G'$에서 원 안의 특이점만 뺀 집합 위의 함수로 보고 (1)을 쓰면 됩니다. 이렇게 줄여도 각 특이점에서 유수를 정하는 정의역은 바뀌지 않습니다.

닫힌 공 $C(a, r)$가 $G$에 든다는 가정은 원 안의 특이점이 모두 목록에 올라 있다는 뜻이기도 합니다. 원판 안에 목록에 없는 "구멍"이 있으면 등식이 깨집니다(아래 반례).

## 증명

:::idea
코시 적분 공식의 첫 번호로 $C(a, r)$를 품는 열린 공 $B(a, R) \subseteq G$를 잡고, $f$를 $B(a, R) - Z$로 줄여 별 모양 열린집합의 유수 정리를 씁니다. 원 안의 점에서 $\int_{\gamma_{a,r}} (z - z_k)^{-1}\,dz = 2\pi i$입니다. (2)는 원 밖의 특이점을 뺀 열린집합에 (1)을 씁니다.
:::

:::hint
$f$를 줄여도 유수가 같다는 것은 유수의 국소성의 (i)에서 열린집합 $U$를 $B(a, R)$에서 다른 특이점을 뺀 집합으로 두면 나옵니다.
:::

:::proof
**(1)의 증명.** $G$ 위의 값이 늘 $0$인 함수는 정칙함수이므로([[complex-derivative|복소 미분]]의 (5)) [[cauchy-integral-formula|코시 적분 공식]]의 (1)을 그 함수에 쓰면, $r < R$이고 $B(a, R) \subseteq G$인 실수 $R$이 있습니다. $B = B(a, R)$로 둡니다. [[star-shaped-open-set|별 모양 열린집합]]의 (1)에 의해 $B$는 $a$에 대해 별 모양인 열린집합입니다. $|z_k - a| < r < R$이므로 $z_k \in B$이고 $Z \subseteq B$입니다.

*줄인 함수.* [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간]]의 (2)에 의해 유한집합 $Z$는 닫힌집합이므로 $B - Z = B \cap (\mathbb{C} - Z)$는 [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 열린집합이고, $B - Z \subseteq G - Z$이므로 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 제한 $f_B = f|_{B - Z}$는 정칙함수입니다.

*유수가 같다.* $k$를 하나 고정하고 $G_k = G - (Z - \{z_k\})$, $B_k = B - (Z - \{z_k\})$로 둡니다. [[isolated-singularity|고립 특이점]]의 (6)을 $G$, $Z$, $f$와 $B$, $Z$, $f_B$에 쓰면 둘 다 $z_k$를 원소로 갖는 열린집합이고, $B_k \subseteq G_k$이며 $B_k - \{z_k\} = B - Z$입니다. $\operatorname{Res}(f, z_k)$는 $f$를 $G_k - \{z_k\}$ 위의 함수로 본 유수이고, $\operatorname{Res}(f_B, z_k)$는 $f_B$를 $B_k - \{z_k\}$ 위의 함수로 본 유수입니다([[residue|유수]]의 유한 개의 점을 뺀 집합에서의 유수). $f_B = f|_{B_k - \{z_k\}}$이므로 유수의 (2)의 (i)을 $U = B_k$로 쓰면 $\operatorname{Res}(f_B, z_k) = \operatorname{Res}(f, z_k)$입니다.

*별 모양 열린집합의 유수 정리.* [[path-in-the-complex-plane|경로]]의 (3)에 의해 $\gamma_{a,r}$는 닫힌 C¹ 경로이고 그 상은 $K = \{z \in \mathbb{C} : |z - a| = r\}$입니다. $z \in K$이면 $|z - a| = r < R$이므로 $z \in B$이고, $|z_k - a| < r$이므로 $z \ne z_k$입니다. 따라서 $K \subseteq B - Z \subseteq G - Z$이고, 진술의 첫 부분이 성립합니다. [[residue-theorem-for-star-shaped-sets|별 모양 열린집합의 유수 정리]]를 $G$ 자리에 $B$, $p$ 자리에 $a$, $f$ 자리에 $f_B$, $\Gamma$ 자리에 닫힌 경로열 $(\gamma_{a,r})$를 두고 쓰면
$$
\begin{aligned}
&\int_{\gamma_{a,r}} f_B \\
&\quad = \sum_{k=1}^{n} \operatorname{Res}(f_B, z_k) \int_{\gamma_{a,r}} \frac{1}{z - z_k}\,dz
\end{aligned}
$$
입니다. $|z_k - a| < r$이므로 [[integrals-over-circles|원 위의 적분]]의 (3)에 의해 각 $k$에서 $\int_{\gamma_{a,r}} (z - z_k)^{-1}\,dz = 2\pi i$입니다. $K$의 모든 점에서 $f_B$와 $f$의 값이 같으므로 [[path-integral|경로 적분]]의 (1)에 의해 $\int_{\gamma_{a,r}} f_B = \int_{\gamma_{a,r}} f$입니다. 앞 단계의 유수의 등식과 [[complex-finite-sum]]의 (1)(항마다 같으면 합도 같다), (4)(상수배의 선형성)에 의해
$$
\begin{aligned}
\int_{\gamma_{a,r}} f &= \sum_{k=1}^{n} 2\pi i \operatorname{Res}(f, z_k) \\
&= 2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, z_k)
\end{aligned}
$$
입니다. $n = 0$이면 오른쪽은 빈 합에 $2\pi i$를 곱한 것이므로 $0$입니다(complex-finite-sum 의 (2)).

**(2)의 증명.** $Z_{\mathrm{in}} = Z \cap B(a, r)$, $Z_{\mathrm{out}} = \{z \in Z : |z - a| > r\}$로 둡니다(이 증명 안의 이름). 둘 다 유한집합 $Z$의 부분집합이므로 [[subset-of-finite-set]]의 (1)에 의해 유한집합입니다. $Z$의 점 $z$는 $|z - a| \ne r$이므로 $|z - a| < r$이거나 $|z - a| > r$이고, 따라서 $Z = Z_{\mathrm{in}} \cup Z_{\mathrm{out}}$이며 두 집합은 서로 만나지 않습니다. $Z_{\mathrm{in}}$의 원소를 서로 다르게 늘어놓은 열 $w_1, \dots, w_m$을 아무것이나 하나 잡습니다([[finite-set]]의 정의의 전단사).

*원 밖의 점을 뺀 정의역.* $G' = G - Z_{\mathrm{out}}$로 둡니다. 앞에서와 같이 거리공간은 하우스도르프 공간의 (2)와 거리공간의 열린집합의 (3)에 의해 $G' = G \cap (\mathbb{C} - Z_{\mathrm{out}})$은 열린집합입니다. $C(a, r)$의 점 $z$는 $|z - a| \le r$이므로 $Z_{\mathrm{out}}$의 원소가 아니고, $C(a, r) \subseteq G$이므로 $C(a, r) \subseteq G'$입니다. 또 $G' - Z_{\mathrm{in}} = G - Z$이므로 $f$는 $G' - Z_{\mathrm{in}}$ 위의 정칙함수입니다.

*(1)을 쓴다.* $w_1, \dots, w_m$은 $B(a, r)$의 서로 다른 점이고 $Z_{\mathrm{in}} = \{w_1, \dots, w_m\}$이므로, (1)을 $G$ 자리에 $G'$, $Z$ 자리에 $Z_{\mathrm{in}}$을 두고 쓰면 $\gamma_{a,r}$의 상은 $G' - Z_{\mathrm{in}} = G - Z$의 부분집합이고
$$
\int_{\gamma_{a,r}} f = 2\pi i \sum_{j=1}^{m} \operatorname{Res}{}'(f, w_j)
$$
입니다. 여기서 $\operatorname{Res}{}'(f, w_j)$는 $f$를 $G' - (Z_{\mathrm{in}} - \{w_j\})$에서 $w_j$를 뺀 집합 위의 함수로 본 유수입니다(이 증명 안의 표기). $w_j \notin Z_{\mathrm{out}}$이므로
$$
\begin{aligned}
&G' - (Z_{\mathrm{in}} - \{w_j\}) \\
&\quad = G - \bigl((Z_{\mathrm{out}} \cup Z_{\mathrm{in}}) - \{w_j\}\bigr) \\
&\quad = G - (Z - \{w_j\})
\end{aligned}
$$
이고, 두 유수는 같은 정의역 위의 같은 함수의 유수이므로 $\operatorname{Res}{}'(f, w_j) = \operatorname{Res}(f, w_j)$입니다. 이것이 (2)입니다.
:::

## 예시와 반례

:::example[원 밖에 특이점이 하나 있는 함수]
$z$에서의 값이 $f(z) = 1/((z - 1)(z - 4))$인 함수 $f : \mathbb{C} - \{1, 4\} \to \mathbb{C}$는 정칙함수입니다. $G = \mathbb{C}$, $Z = \{1, 4\}$로 두고 원 $\gamma_{0,2}$를 봅시다. $|1| = 1 < 2$이고 $|4| = 4 > 2$이므로 $Z$의 어느 점도 원 위에 없고 $Z \cap B(0, 2) = \{1\}$입니다.

$1$에서의 유수는 $f$를 $\mathbb{C} - \{4\}$에서 $1$을 뺀 집합 위의 함수로 본 것입니다. 거기서 $f(z) = g(z)/(z - 1)$이고 $g(z) = 1/(z - 4)$는 $\mathbb{C} - \{4\}$ 위의 정칙함수이므로, [[computing-residues|유수의 계산]]의 (1)($m = 1$)에 의해 $\operatorname{Res}(f, 1) = g(1) = -1/3$입니다. (2)에 의해
$$
\int_{\gamma_{0,2}} f = 2\pi i \cdot \Bigl(-\frac{1}{3}\Bigr) = -\frac{2\pi i}{3}
$$
입니다. 반지름이 $5$인 원 $\gamma_{0,5}$에서는 두 점이 모두 원 안에 있고, 같은 방법으로 $\operatorname{Res}(f, 4) = 1/(4 - 1) = 1/3$이므로 $\int_{\gamma_{0,5}} f = 2\pi i(-1/3 + 1/3) = 0$입니다.
:::

:::counterexample[목록에 없는 점이 원판 안에 빠져 있는 경우]
$G = \mathbb{C} - \{0\}$, $Z = \emptyset$으로 두고, $z$에서의 값이 $1/z$인 정칙함수 $f : G \to \mathbb{C}$와 원 $\gamma_{1,2}$를 봅시다. $\gamma_{1,2}$의 상의 점 $z$는 $|z - 1| = 2$이므로 $|z| \ge |z - 1| - 1 = 1$이어서 $0$을 지나지 않고, $f$는 그 상 위에서 연속입니다. 진술의 공식을 억지로 쓰면 오른쪽은 빈 합이라 $0$입니다. 그러나 $|0 - 1| = 1 < 2$이므로 [[integrals-over-circles|원 위의 적분]]의 (3)에 의해
$$
\int_{\gamma_{1,2}} \frac{1}{z}\,dz = 2\pi i \ne 0
$$
입니다. 이 경우 $0 \in C(1, 2)$인데 $0 \notin G$이므로 $C(1, 2) \subseteq G$라는 가정이 성립하지 않습니다. $G = \mathbb{C}$, $Z = \{0\}$으로 보면 가정이 성립하고, $\operatorname{Res}(f, 0) = 1$이라 (1)이 $2\pi i$를 줍니다.
:::

## 확인 질문

:::check[(2)에서 $Z$의 점이 원 위에 있으면 무엇이 안 되는가?]
$\gamma_{a,r}$의 상이 $f$의 정의역 $G - Z$의 부분집합이 아니게 되어 $\int_{\gamma_{a,r}} f$가 정해지지 않습니다. 그래서 (2)는 $Z$의 모든 점에서 $|z - a| \ne r$을 가정합니다. 원 위의 점을 피하려면 반지름을 조금 바꾸면 됩니다.
:::

:::check[(1)에서 $f$가 $G$ 전체에서 정칙이면 무엇을 얻는가?]
$n = 0$, $Z = \emptyset$인 경우이므로 $\int_{\gamma_{a,r}} f = 0$입니다. 원 위의 적분이 $0$이라는 이 결론은 코시 정리로도 얻을 수 있습니다. $C(a, r)$를 품는 열린 공 $B(a, R) \subseteq G$ 위에서 [[cauchy-theorem-for-star-shaped-sets|별 모양 열린집합의 코시 정리]]의 (5)를 쓰면 됩니다.
:::
