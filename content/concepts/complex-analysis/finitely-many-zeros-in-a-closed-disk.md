---
title: 닫힌 원판 안의 영점은 유한 개
title_en: Finitely Many Zeros in a Closed Disk
aliases: [영점의 유한성, finiteness of zeros]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "G 가 열린집합이고 f 가 G 위의 정칙함수이며 닫힌 공 C(a, r) 가 G 에 들고, C(a, r) 의 영점마다 중복도가 정해지면 C(a, r) 안의 영점은 유한 개이다. C(a, r) 를 품는 조금 큰 열린 공에서 f 가 영함수가 아니면, 특히 원 위의 한 점에서 f 가 0 이 아니면 이 가정이 성립한다. 증명은 영점을 많아야 하나 품는 열린 공 전체의 집합족과 C(a, r) 의 콤팩트성으로 하고, 점마다 반지름을 고르지 않는다."
requires: [zeros-of-holomorphic-functions, identity-theorem, complex-exponential-is-onto, trigonometric-values-and-pi-estimates, complex-exponential-function, definition-of-pi, zero-derivative-on-a-region, compact-space, compact-subsets-of-complex-plane, family-of-sets, image-of-finite-set, subset-of-finite-set, finite-set, complex-derivative, complex-derivative-rules, cauchy-integral-formula, star-shaped-open-set, complex-plane-as-metric-space, open-ball-is-open, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, Exercise ex_compactAndIsolated, source/exercises-chap9.ptx:465–515; Residues 절, Theorem residuethm 의 증명, source/sec_residues.ptx:58–70; Argument Principle 절, Theorem argprinc 의 증명, source/sec_argprinc.ptx:122–133; 8장 연습문제, source/exercises-chap8.ptx:463–492"
    checked: original
    note: "출처 연습문제 ex_compactAndIsolated(465–515줄)는 닫혀 있고 유계이며 모든 점이 자기 안에서 고립된 S ⊂ ℂ 가 유한집합임을 세 단계로 보이게 한다. 첫 과제(473–486줄)는 'For each z∈S we can choose φ(z) > 0' 으로 점마다 반지름을 정해 D[z, φ(z)] 가 z 밖의 S 의 점을 품지 않게 하고 φ 가 연속임을 보이라 하며, 둘째 과제(487–501줄)는 극값 정리로 φ 의 최솟값 r_0 을 얻어 반지름 r_0/2 인 원판들이 서로 만나지 않음을 보이게 하고, 셋째 과제(502–514줄)는 넓이를 비교해 원판의 개수를 누르게 한다. 이 항목은 점마다 반지름을 정하지 않고, 영점을 많아야 하나 품는 열린 공 전체를 조건으로 정한 집합족으로 C(a, r) 를 덮은 뒤 콤팩트성으로 유한 부분족을 얻고, 그 공들에서 '공 안의 하나뿐인 영점'으로 가는 전사를 쓴다. Residues 절의 Theorem residuethm 의 증명(58–70줄)은 γ 안의 특이점의 집합 S 가 닫혀 있고 유계이며 그 점들이 S 에서 고립되어 있다고 하고 이 연습문제로 S 가 유한하다고 한다. Argument Principle 절의 Theorem argprinc 의 증명(122–133줄)은 γ 안의 영점과 극을 늘어놓은 뒤 '(You may meditate about the fact why there can be only finitely many zeros and poles inside γ.)' 라고 하고, 필요하면 G 를 줄여 그것들만 남긴다고 한다. 예시 '$\\exp(z) - 1$의 영점 가운데 원판 안의 것'의 함수 exp(z) − 1 과 그 영점 2kπi 는 8장 연습문제(exercises-chap8.ptx:463–492)가 영점의 중복도를 구하게 하는 함수의 하나이다."
  - ref: lebl-guide-complex-analysis
    loc: "3.5절 연습문제, Exercise 3.5.8 a) (p.90); 5.2절 연습문제, Exercise 5.2.25 (p.131); 5.4절 Counting zeros and poles, Theorem 5.4.1 뒤 문단 (p.136–137); 5.4절 연습문제, Exercise 5.4.1, 5.4.2 (p.138)"
    checked: original
    note: "출처 Exercise 3.5.8 a)(p.90)는 영역 U 가 닫힌 단위원판을 품고 f : U → ℂ 가 정칙이며 단위원 위에서 |f| = 1 일 때 f 가 𝔻 에 영점을 유한 개만 가짐을 보이게 한다. Exercise 5.2.25(p.131)는 리만 구면 위의 정칙함수 f : ℂ∞ → ℂ∞ 의 극과 영점이 유한 개임을 보이게 한다. 5.4절의 Theorem 5.4.1 뒤 문단(p.136–137)은 유리형 함수의 영점과 극이 가산 무한 개일 수 있지만 감는 수 n(Γ; z) 가 0 이 아닌 것은 유한 개뿐이라고 하고(연습문제로 미룬다), Exercise 5.4.1(p.138)이 그것을, Exercise 5.4.2(p.138)가 그런 영점과 극만 남도록 U 를 줄일 수 있음을 보이게 한다. 이 항목은 원 경로에 대해, 영점만 다룬다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
영점, 영점의 분류의 (가), (나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이고, 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, R)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이며, $a$는 복소수, $r$은 양의 실수이고 $C(a, r) \subseteq G$이다.
$$
Z = \{z \in C(a, r) : f(z) = 0\}
$$
로 둔다.

1. (**유한성**) $Z$의 모든 점에서 영점의 분류의 (나)가 성립한다고 하자. 곧 $C(a, r)$에 있는 $f$의 영점 가운데 (가)가 성립하는 것은 없다. 그러면 $Z$는 유한집합이다. 따라서 $Z$의 부분집합인 $\{z \in B(a, r) : f(z) = 0\}$과 $\{z \in \mathbb{C} : |z - a| = r,\ f(z) = 0\}$도 유한집합이다. 유한집합 $A$가 원소를 $n$개 가지면 [[finite-set]]의 정의의 전단사 $\{1, \dots, n\} \to A$로 $A$의 원소를 서로 다른 복소수 $z_1, \dots, z_n$으로 늘어놓을 수 있다($n = 0$이면 $A = \emptyset$이다).
2. (**(1)의 가정이 성립하는 경우**) 다음 셋 가운데 하나가 성립하면 $Z$의 모든 점에서 영점의 분류의 (나)가 성립한다.
   - (i) $r < R$이고 $B(a, R) \subseteq G$인 실수 $R$과 $f(w) \ne 0$인 $w \in B(a, R)$가 있다.
   - (ii) $f(w) \ne 0$인 $w \in C(a, r)$가 있다. 특히 $|w - a| = r$이고 $f(w) \ne 0$인 복소수 $w$가 있으면 이것이 성립한다.
   - (iii) $G$가 영역이고 $f(w) \ne 0$인 $w \in G$가 있다.
:::

:::english
Zeros, alternatives (가) and (나) of the classification of zeros, and the multiplicity of a zero are those of the entry on zeros of holomorphic functions, and regions are those of the entry on regions and functions with zero derivative. Holomorphic functions are those of the entry on the complex derivative. Finite sets and "has $n$ elements" are those of the entry on finite sets. The metric of $\mathbb{C}$, open balls $B(a, R)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in place of complex numbers those of the entry on the field of complex numbers, and absolute values those of the entry on the modulus of a complex number.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $f : G \to \mathbb{C}$ is a holomorphic function, $a$ is a complex number, $r$ is a positive real number, and $C(a, r) \subseteq G$. Put
$$
Z = \{z \in C(a, r) : f(z) = 0\}.
$$

1. (**Finiteness**) Suppose alternative (나) of the classification of zeros holds at every point of $Z$; that is, no zero of $f$ in $C(a, r)$ satisfies (가). Then $Z$ is a finite set. Hence the subsets $\{z \in B(a, r) : f(z) = 0\}$ and $\{z \in \mathbb{C} : |z - a| = r,\ f(z) = 0\}$ of $Z$ are also finite. If a finite set $A$ has $n$ elements, the bijection $\{1, \dots, n\} \to A$ in the definition of finite sets lists the elements of $A$ as distinct complex numbers $z_1, \dots, z_n$ ($A = \emptyset$ if $n = 0$).
2. (**When the hypothesis of (1) holds**) If one of the following three holds, then alternative (나) of the classification of zeros holds at every point of $Z$.
   - (i) There are a real number $R$ with $r < R$ and $B(a, R) \subseteq G$ and a point $w \in B(a, R)$ with $f(w) \ne 0$.
   - (ii) There is $w \in C(a, r)$ with $f(w) \ne 0$. In particular this holds if there is a complex number $w$ with $|w - a| = r$ and $f(w) \ne 0$.
   - (iii) $G$ is a region and there is $w \in G$ with $f(w) \ne 0$.
:::

## 직관

영점의 분류의 (나)가 성립하는 영점은 고립되어 있습니다. 그 영점을 중심으로 하는 작은 열린 공 안에는 그 영점 말고 다른 영점이 없습니다. 영점이 아닌 점도 연속성 때문에 영점이 하나도 없는 작은 열린 공을 가집니다. 그러니 $C(a, r)$의 점은 모두 "영점을 많아야 하나 품는 열린 공"에 들어 있습니다. $C(a, r)$는 콤팩트이므로 그런 공 유한 개로 덮이고, 공 하나에 영점이 많아야 하나이니 영점도 유한 개입니다.

증명은 점마다 반지름을 하나씩 정하지 않습니다. "영점을 많아야 하나 품는, $G$ 안의 열린 공"을 모두 모은 집합족은 조건으로 정한 집합이고, 각 점이 그런 공에 든다는 것은 "그런 공이 있다"는 존재 명제일 뿐입니다. 유한 개를 골라 내는 일은 콤팩트성이 한 번에 해 주고, 남은 공마다 영점은 하나뿐이므로 공에서 영점으로 가는 함수도 고르는 일 없이 정해집니다.

(1)의 가정은 빼면 안 됩니다. 값이 늘 $0$인 함수는 $C(a, r)$의 모든 점이 영점이고, 그 영점들은 모두 (가)를 만족합니다(아래 반례). (2)는 이 가정을 손쉽게 확인하는 방법입니다. 원을 품는 조금 큰 열린 공은 영역이므로, 거기서 $f$가 영함수가 아니기만 하면 [[identity-theorem|일치 정리]]가 모든 영점의 중복도를 정해 줍니다.

## 증명

:::idea
영점을 많아야 하나 품는 $G$ 안의 열린 공 전체의 집합족 $\mathcal{U}$로 $C(a, r)$를 덮고, 콤팩트성으로 그 유한 부분족 $\mathcal{F}$를 얻습니다. 영점을 품는 $\mathcal{F}$의 공에 그 안의 하나뿐인 영점을 대응시키면 $Z$로 가는 전사가 되므로 $Z$는 유한집합입니다. (2)는 일치 정리를 원판에 씁니다.
:::

:::hint
$f(z) \ne 0$인 점과 $f(z) = 0$인 점에서 $\mathcal{U}$의 원소를 찾는 근거가 다릅니다. 앞의 것은 연속성, 뒤의 것은 고립된 영점의 정리입니다.
:::

:::proof
**(1)의 증명.** $\mathbb{C}$의 부분집합 $U$ 가운데 다음 두 조건을 만족하는 것 전체의 집합족을 $\mathcal{U}$라 합시다([[family-of-sets]]의 조건으로 정한 부분집합. $\mathcal{U} \subseteq \mathscr{P}(\mathbb{C})$이고 이 증명 안의 이름입니다).

- (U1) 어떤 복소수 $c$와 양의 실수 $s$에서 $U = B(c, s)$이고 $U \subseteq G$이다.
- (U2) $u, u' \in U$이고 $f(u) = 0$, $f(u') = 0$이면 $u = u'$이다. 곧 $U$는 $f$의 영점을 많아야 하나 품는다.

[[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 $\mathcal{U}$의 원소는 모두 열린집합입니다.

*$C(a, r) \subseteq \bigcup \mathcal{U}$이다.* $z \in C(a, r)$라 합시다. $z \in G$입니다.

- $f(z) \ne 0$이면, $f$는 $z$에서 복소 미분가능하므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)($g = f$, $z_0 = z$)에 의해 어떤 실수 $s > 0$에서 $B(z, s) \subseteq G$이고 $B(z, s)$의 모든 점에서 $f$는 $0$이 아닙니다. 그러면 $B(z, s)$는 영점을 품지 않으므로 (U2)가 저절로 성립하고, $B(z, s) \in \mathcal{U}$입니다.
- $f(z) = 0$이면 $z \in Z$이므로 가정에 의해 영점의 분류의 (나)가 성립하고, [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)에 의해 어떤 실수 $s > 0$에서 $B(z, s) \subseteq G$이고 $0 < |u - z| < s$인 모든 $u$에서 $f(u) \ne 0$입니다. $u \in B(z, s)$가 영점이면 $|u - z| < s$이고, $u \ne z$라면 [[modulus-of-complex-number]]의 (1)에 의해 $0 < |u - z|$이어서 $f(u) \ne 0$이 되므로 $u = z$입니다. 따라서 $B(z, s)$의 영점은 $z$뿐이고 (U2)가 성립하여 $B(z, s) \in \mathcal{U}$입니다.

어느 경우든 $z \in B(z, s) \in \mathcal{U}$이므로 $z \in \bigcup \mathcal{U}$입니다. 두 경우 모두 "그런 $s$가 있다"는 명제 하나를 쓴 것이고, 점마다 반지름을 정해 두지는 않았습니다.

*유한 부분족.* [[compact-subsets-of-complex-plane|복소평면의 콤팩트 부분집합]]의 (2)에 의해 $C(a, r)$는 $\mathbb{C}$의 콤팩트 부분집합입니다. $\mathcal{U}$는 열린집합들의 집합족이고 $C(a, r) \subseteq \bigcup \mathcal{U}$이므로, [[compact-space|콤팩트 공간]]의 (3)의 (a)에서 (b)로 가는 방향에 의해 $C(a, r) \subseteq \bigcup \mathcal{F}$인 $\mathcal{U}$의 유한 부분족 $\mathcal{F}$가 있습니다.

*$Z$로 가는 전사.* $\mathcal{F}' = \{U \in \mathcal{F} : U \cap Z \ne \emptyset\}$으로 두면 $\mathcal{F}'$은 유한집합 $\mathcal{F}$의 부분집합이므로 [[subset-of-finite-set]]의 (1)에 의해 유한집합입니다. $U \in \mathcal{F}'$이면 $U \cap Z$는 공집합이 아니고, $U \cap Z$의 원소는 $U$에 있는 $f$의 영점이므로 (U2)에 의해 $U \cap Z$의 원소는 정확히 하나입니다. $U \in \mathcal{F}'$에 그 하나뿐인 원소를 대응시키는 함수를 $\varphi : \mathcal{F}' \to Z$라 합시다. 하나뿐인 원소를 대응시키므로 고르는 일이 없습니다. $\varphi$는 전사입니다. $z \in Z$이면 $z \in C(a, r) \subseteq \bigcup \mathcal{F}$이므로 $z \in U$인 $U \in \mathcal{F}$가 있고, $z \in U \cap Z$이므로 $U \in \mathcal{F}'$이며 $\varphi(U) = z$이기 때문입니다. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $Z$는 유한집합입니다. ($Z = \emptyset$이면 $\mathcal{F}' = \emptyset$이고 $\varphi$는 빈 함수입니다. 이때도 논법은 그대로입니다.)

$\{z \in B(a, r) : f(z) = 0\}$과 $\{z \in \mathbb{C} : |z - a| = r,\ f(z) = 0\}$은 $Z$의 부분집합이므로(복소평면의 거리의 (3)에 의해 두 집합의 점은 $C(a, r)$의 점입니다) subset-of-finite-set 의 (1)에 의해 유한집합입니다. 마지막 문장은 [[finite-set]]의 "원소를 $n$개 갖는다"의 정의 그대로입니다.

**(2)의 (i).** $B = B(a, R)$로 둡니다. [[star-shaped-open-set|별 모양 열린집합]]의 (1)과 (2)에 의해 $B$는 영역입니다. $B$는 열린집합이고 $B \subseteq G$이므로 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 제한 $f|_B : B \to \mathbb{C}$는 정칙함수이고, $w \in B$에서 $f|_B(w) = f(w) \ne 0$입니다. [[identity-theorem|일치 정리]]의 (4)에 의해 $f|_B$의 모든 영점에서 영점의 분류의 (나)가 ($f|_B$에 대해) 성립합니다.

$z \in Z$라 합시다. $|z - a| \le r < R$이므로 $z \in B$이고 $z$는 $f|_B$의 영점입니다. $z$에서 $f$에 대해 영점의 분류의 (가)가 성립한다고 해 봅시다. 곧 어떤 실수 $s > 0$에서 $B(z, s) \subseteq G$이고 $B(z, s)$의 모든 점에서 $f = 0$입니다. $s' = \min(s,\ R - |z - a|)$로 두면 $s' > 0$이고, $|u - z| < s'$이면 $|u - a| \le |u - z| + |z - a| < R$이므로 $B(z, s') \subseteq B(z, s) \cap B$입니다. 따라서 $B(z, s')$의 모든 점에서 $f|_B = 0$이고, $z$에서 $f|_B$에 대해 (가)가 성립합니다. 이것은 $f|_B$에 대해 (가)와 (나) 가운데 정확히 하나가 성립한다는 영점의 분류([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1))와 어긋납니다. 따라서 $z$에서 $f$에 대해 (가)가 성립하지 않고, 같은 (1)에 의해 (나)가 성립합니다.

**(2)의 (ii).** [[cauchy-integral-formula|코시 적분 공식]]의 (1)을 $f$에 쓰면 $r < R$이고 $B(a, R) \subseteq G$인 실수 $R$이 있습니다. $w \in C(a, r)$이면 $|w - a| \le r < R$이므로 $w \in B(a, R)$이고, (i)의 가정이 성립합니다. $|w - a| = r$인 $w$는 $C(a, r)$의 원소입니다.

**(2)의 (iii).** 일치 정리의 (4)를 $G$와 $f$에 그대로 쓰면 $f$의 모든 영점에서, 특히 $Z$의 모든 점에서 (나)가 성립합니다.
:::

## 예시와 반례

:::example[$\exp(z) - 1$의 영점 가운데 원판 안의 것]
$z$에서의 값이 $f(z) = \exp(z) - 1$인 정함수 $f : \mathbb{C} \to \mathbb{C}$를 봅시다. [[complex-exponential-is-onto|복소 지수함수는 전사]]의 (5)에 의해 $f$의 영점 전체는 $2\pi i \mathbb{Z} = \{2\pi i n : n \in \mathbb{Z}\}$이고, 이것은 무한집합입니다. 그래도 닫힌 공 $C(0, 7)$ 안의 영점은 유한 개입니다. $1 \notin 2\pi i\mathbb{Z}$이므로 $f(1) = \exp(1) - 1 \ne 0$이고 $1 \in C(0, 7)$이므로 (2)의 (ii)에 의해 (1)의 가정이 성립하기 때문입니다.

실제로 $|2\pi i n| = 2\pi |n|$이고 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이므로 $2\pi < 32/5 < 7 < 12 < 4\pi$입니다. 따라서 $|n| \le 1$이면 $2\pi|n| < 7$이고 $|n| \ge 2$이면 $2\pi|n| \ge 4\pi > 7$이어서, $C(0, 7)$의 영점은 $0$, $2\pi i$, $-2\pi i$의 셋입니다.
:::

:::counterexample[영함수의 영점]
$G = \mathbb{C}$에서 값이 늘 $0$인 함수 $f$는 정칙함수이고, $C(0, 1)$의 모든 점이 $f$의 영점입니다. 곧 $Z = C(0, 1)$이고, 이것은 유한집합이 아닙니다. $Z$가 원소를 $N$개 갖는다면, 서로 다른 자연수 $k$에서 $\iota(1/k)$들은 서로 다른 $Z$의 점이므로 $\{\iota(1/k) : 1 \le k \le N + 1\}$은 원소를 $N + 1$개 갖는 $Z$의 부분집합이 되어 [[subset-of-finite-set]]의 (1)과 어긋나기 때문입니다. 이 영점들은 모두 영점의 분류의 (가)를 만족하므로(어느 반지름의 공에서도 $f = 0$), (1)의 가정이 성립하지 않습니다. 곧 (1)에서 "(가)가 성립하는 영점이 없다"는 가정을 빼면 결론이 깨집니다.
:::

:::counterexample[원판 밖에서만 영함수가 아닌 경우]
$G = B(0, 1) \cup B(3, 1)$로 두고 $f : G \to \mathbb{C}$를 $B(0, 1)$에서 $0$, $B(3, 1)$에서 $1$로 정합시다. 두 열린 공은 서로 만나지 않으므로($|z| < 1$이고 $|z - 3| < 1$이면 $3 \le |z| + |z - 3| < 2$가 되어 어긋납니다) $f$는 잘 정해지고, 각 점을 품는 두 열린 공 가운데 하나에서 상수이므로 [[complex-derivative|복소 미분]]의 (5)와 (4)의 (i)에 의해 정칙함수입니다. $f(3) = 1 \ne 0$이지만 $C(0, 1/2)$의 모든 점은 (가)를 만족하는 영점입니다. (2)의 (iii)은 $G$가 영역이라는 가정을 요구하는데, 이 $G$는 영역이 아닙니다. (2)의 (i)에서 $f(w) \ne 0$인 점 $w$를 $C(a, r)$를 품는 열린 공 $B(a, R) \subseteq G$ 안에서 찾는 것도 이 때문입니다.
:::

## 확인 질문

:::check[$Z$가 유한집합이라는 결론에서 원 위의 영점까지 세는가?]
셉니다. $Z$는 닫힌 공 $C(a, r)$, 곧 $|z - a| \le r$인 점들의 영점이므로 원 $|z - a| = r$ 위의 영점도 포함합니다. 원 위의 영점의 집합과 열린 공 $B(a, r)$의 영점의 집합은 $Z$를 둘로 나눈 것이고, 둘 다 유한집합입니다.
:::

:::check[(1)의 증명에서 $\mathcal{U}$의 공 하나가 영점을 둘 품으면 무엇이 잘못되는가?]
$\mathcal{F}'$의 공 $U$에 $U \cap Z$의 원소를 대응시키는 함수가 정해지지 않습니다. 원소가 둘이면 어느 것을 대응시킬지 골라야 하고, 고르지 않으려면 하나뿐이어야 합니다. 그래서 $\mathcal{U}$를 정할 때 (U2)로 영점을 많아야 하나 품는 공만 모았습니다.
:::
