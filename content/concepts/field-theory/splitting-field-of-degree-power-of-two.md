---
title: 차수가 2의 거듭제곱인 분해체
title_en: Splitting Fields of Degree a Power of Two
aliases: [분해체의 차수가 2의 거듭제곱이면 이차 탑, splitting field of 2-power degree, quadratic tower from a 2-group]
kind: theorem
field: field-theory
msc: ["12F10", "51M15"]
level: undergrad
summary: "ℂ 의 부분체 F 위의 다항식 f 의 근을 모두 붙인 체 E 의 차수 [E : F] 가 2^k 이면, 갈루아 군에 위수 1, 2, …, 2^k 인 부분군의 사슬이 있고 그 고정체들이 차수 2 인 중간체의 사슬을 이루어 E 는 F 의 길이 k 인 이차 탑의 꼭대기이다. 따라서 F ⊆ Con 이면 E ⊆ Con 이다."
requires: [group, splitting-fields-in-complex-numbers, fundamental-theorem-of-galois-theory, automorphism-group-of-extension, fixed-field, subfield, p-group, sylow-subgroup, first-sylow-theorem, prime-power-divisors, integer-cancellation, subset-of-finite-set, tower-law, quadratic-tower, constructible-point, constructible-iff-in-a-quadratic-tower, quadratic-tower-examples, cyclotomic-field, galois-group-of-cyclotomic-field, homomorphism-kernel-and-image, cyclotomic-field-examples, euler-phi-of-prime-power]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "23.3절 Applications, Theorem 23.34 Fundamental Theorem of Algebra의 증명 (p.307); 23.5 Exercises 4(g), 5(d) (p.308); 21.3절 Geometric Constructions, Theorem 21.43 (p.273), Doubling the Cube and Squaring the Circle (p.274); 21.5 Exercises 3(b) (p.276); 4.2절 Multiplicative Group of Complex Numbers, Example 4.26 (p.53)"
    checked: original
    note: "출처의 대수학의 기본정리 증명 둘째 문단은 L/ℂ 의 갈루아 군이 2-군이고 위수가 2 이상이라는 데서 'By the first Sylow Theorem and the Fundamental Theorem of Galois Theory, there exists a subgroup G of G(L/C) of index 2 and a field E fixed elementwise by G. Then [E : C] = 2' 라고 하여, 2-군에서 실로우 제1 정리로 부분군을 얻고 그 고정체로 차수 2 인 중간체를 얻는다. 이 항목의 (1), (2)는 같은 발상을 한 단계가 아니라 위수 1, 2, …, 2^k 인 부분군의 사슬 전체에 써서 차수 2 인 중간체의 사슬을 얻는다. 예 '$8$번째 원분체'의 다항식 X^8 − 1 은 23.5 Exercises 4(g)(p.308)의 x^8 − 1 과 같다. 반례 '$X^3 - 2$의 분해체'의 다항식은 23.5 Exercises 5(d)(p.308)의 x^3 − 2 와 같고, 그 근이 작도되지 않는다는 것은 21.3절 Geometric Constructions 의 Doubling the Cube and Squaring the Circle(p.274)이 차수 3 으로 보이는 것과 같은 결론이다. 21.3절 Theorem 21.43(p.273)은 실수 α 가 작도할 수 있는 수인 것과, Q = F_0 ⊂ F_1 ⊂ ⋯ ⊂ F_k 이고 F_i = F_{i−1}(√α_i) 인 체의 열이 있어 α ∈ F_k 인 것이 동치라고 진술한다. (4)가 이차 탑의 꼭대기 E 의 원소가 작도된다는 데서 E ⊆ Con 을 얻는 것은 그 ⇐ 쪽과 같은 결론이다. 예 '$8$번째 원분체'의 체는 21.5 Exercises 3(b)(p.276)가 구하게 하는 x^4 + 1 의 Q 위의 분해체와 같은 대상이고, ω_8 은 4.2절 Example 4.26(p.53)이 단위원 위의 여덟 점으로 그리는 8th roots of unity 의 primitive 한 것 가운데 하나(ω = √2/2 + i√2/2)와 같은 수이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 역사 노트 대조, φ 판정의 n = 1, 2, 4 경계와 3 ≤ n ≤ 20 의 표 다시 셈, 부분군 근거의 번호). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
부분체는 [[subfield|부분체]], 유한 확대와 차수 $[E : F]$는 [[extension-field|확대체]]의 것이다. $F$에 $f$의 근을 모두 붙인 체 $F(R)$, $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (ii)와 (1)의 것이다. $\operatorname{Aut}(E/F)$와 그 항등원 $i_E$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이고, 고정체 $E^H$는 [[fixed-field|고정체]]의 것이며, 부분군의 위수 $|H|$는 [[group|군]]의 것이다. 이차 탑과 "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이고, $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. 거듭제곱 $2^j$($j$는 $0$ 이상인 정수, $2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

**설정.** $F$가 $\mathbb{C}$의 부분체이고, $f \in F[X]$가 영다항식이 아니며 $\deg f \ge 1$이고, $R$이 $f$의 $\mathbb{C}$ 안의 근 전체의 집합이며, $E = F(R)$이라 하자. ℂ 안의 분해체의 (3)의 (iii)에 의해 $E$는 $F$의 유한 확대이다. $k$가 $0$ 이상인 정수이고
$$[E : F] = 2^k$$
라 하자. $G = \operatorname{Aut}(E/F)$로 둔다.

1. (부분군의 사슬) $G$는 유한군이고 $|G| = 2^k$이다. $G$의 부분군의 열 $H_0, H_1, \dots, H_k$로서
   - $H_0 = \{i_E\}$이고 $H_k = G$이며,
   - $1 \le i \le k$인 모든 $i$에서 $H_{i-1} \subseteq H_i$이고,
   - $0 \le i \le k$인 모든 $i$에서 $|H_i| = 2^i$

   인 것이 있다.
2. (차수가 $2$인 중간체의 사슬) $H_0, \dots, H_k$가 (1)의 조건을 만족하는 $G$의 부분군의 열이라 하자. $0 \le i \le k$인 $i$마다 $L_i = E^{H_{k-i}}$로 두면, 각 $L_i$는 $E$의 부분체이고 $\mathbb{C}$의 부분체이며 $F \subseteq L_i$이고, $L_0 = F$, $L_k = E$이다. 또 $1 \le i \le k$인 모든 $i$에서 $L_{i-1} \subseteq L_i$이고, $L_i$는 $L_{i-1}$의 유한 확대이며 $[L_i : L_{i-1}] = 2$이다.
3. (이차 탑) 복소수의 열 $\beta_1, \dots, \beta_k$가 있어 (2)의 $L_0, \dots, L_k$와 $\beta_1, \dots, \beta_k$는 $F$의 길이 $k$인 이차 탑이고, 그 꼭대기는 $E$이다. 따라서 $E$의 모든 원소는, 특히 $f$의 $\mathbb{C}$ 안의 근은 모두, $F$ 위의 이차 탑 안에 있다.
4. (작도)
   - (i) $F \subseteq \operatorname{Con}$이면 $E \subseteq \operatorname{Con}$이다.
   - (ii) $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$이다. 따라서 $F = \iota(\mathbb{Q})$이면 $E \subseteq \operatorname{Con}$이고, $f$의 $\mathbb{C}$ 안의 근은 모두 작도할 수 있는 점이다.

$k = 0$이면 $E = F$이고, (1)의 열은 $H_0 = G = \{i_E\}$ 하나, (3)의 이차 탑은 길이 $0$인 탑 $L_0 = F$이다.
:::

:::english
Subfields, finite extensions and the degree $[E : F]$ are as in "Subfields" and "Extension Fields". The field $F(R)$ obtained by adjoining all roots of $f$ to $F$, and $\iota(\mathbb{Q})$, are as in (3)(ii) and (1) of "Splitting Fields in ℂ". $\operatorname{Aut}(E/F)$ and its identity $i_E$ are as in "Automorphism Groups of Extensions", the fixed field $E^H$ is as in "Fixed Fields", and the order $|H|$ of a subgroup is as in "Groups". Quadratic towers and "lies in a quadratic tower over $F$" are as in "Quadratic Towers", and $\operatorname{Con}$ is as in "Constructible Points". The power $2^j$ ($j$ a nonnegative integer, $2^0 = 1$) is as in "Powers of a Prime and Their Divisors".

**Setting.** Let $F$ be a subfield of $\mathbb{C}$, let $f \in F[X]$ be nonzero with $\deg f \ge 1$, let $R$ be the set of all roots of $f$ in $\mathbb{C}$, and let $E = F(R)$. By (3)(iii) of "Splitting Fields in ℂ", $E$ is a finite extension of $F$. Let $k$ be a nonnegative integer with
$$[E : F] = 2^k.$$
Put $G = \operatorname{Aut}(E/F)$.

1. (Chain of subgroups) $G$ is a finite group with $|G| = 2^k$. There is a sequence of subgroups $H_0, H_1, \dots, H_k$ of $G$ such that
   - $H_0 = \{i_E\}$ and $H_k = G$,
   - $H_{i-1} \subseteq H_i$ for all $1 \le i \le k$, and
   - $|H_i| = 2^i$ for all $0 \le i \le k$.
2. (Chain of intermediate fields of degree $2$) Let $H_0, \dots, H_k$ be a sequence of subgroups of $G$ satisfying the conditions in (1). For $0 \le i \le k$ put $L_i = E^{H_{k-i}}$. Then each $L_i$ is a subfield of $E$ and of $\mathbb{C}$ with $F \subseteq L_i$, and $L_0 = F$, $L_k = E$. Moreover, for all $1 \le i \le k$, $L_{i-1} \subseteq L_i$, $L_i$ is a finite extension of $L_{i-1}$, and $[L_i : L_{i-1}] = 2$.
3. (Quadratic tower) There is a sequence of complex numbers $\beta_1, \dots, \beta_k$ such that $L_0, \dots, L_k$ from (2) together with $\beta_1, \dots, \beta_k$ form a quadratic tower of $F$ of length $k$ whose top is $E$. Hence every element of $E$, in particular every root of $f$ in $\mathbb{C}$, lies in a quadratic tower over $F$.
4. (Construction)
   - (i) If $F \subseteq \operatorname{Con}$, then $E \subseteq \operatorname{Con}$.
   - (ii) $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$. Hence if $F = \iota(\mathbb{Q})$, then $E \subseteq \operatorname{Con}$, and every root of $f$ in $\mathbb{C}$ is a constructible point.

If $k = 0$, then $E = F$, the sequence in (1) is just $H_0 = G = \{i_E\}$, and the quadratic tower in (3) is the tower $L_0 = F$ of length $0$.
:::

## 직관

차수 $[E : F]$가 $2^k$이면 갈루아 군 $G$는 원소가 $2^k$개인 $2$-군입니다. $2$-군에는 위수 $1, 2, 4, \dots, 2^k$인 부분군이 하나씩 커지며 이어지는 사슬이 있습니다([[first-sylow-theorem|실로우 제1 정리]]의 (2)). [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]는 부분군과 중간체를 포함을 뒤집어 잇고 부분군의 위수를 $E$ 위의 차수로 바꾸므로, 이 사슬은 $F$에서 $E$까지 한 단계마다 차수가 $2$인 중간체의 사슬로 바뀝니다. 차수가 $2$인 확대는 제곱근 하나를 붙인 것이므로([[quadratic-tower|이차 탑]]의 (3)), $E$는 $F$에서 제곱근을 $k$번 붙여 닿는 체입니다.

사슬을 거꾸로 세는 것에 주의합니다. 부분군이 클수록 고정체는 작으므로, 가장 큰 부분군 $H_k = G$의 고정체가 가장 작은 체 $L_0 = F$이고 가장 작은 부분군 $H_0 = \{i_E\}$의 고정체가 $L_k = E$입니다.

이 정리가 쓰는 가정은 "$E$가 $F$에 $f$의 근을 **모두** 붙인 체"라는 것입니다. 이 사이트의 갈루아 이론의 기본정리는 $E$가 분해체라고 가정하므로, 분해체가 아닌 확대에는 차수가 $2$의 거듭제곱이라도 이 증명을 그대로 쓸 수 없습니다.

## 증명

:::idea
기본정리의 설정을 확인하고, $|G| = 2^k$에 실로우 제1 정리의 (2)를 $k$번 써서 부분군의 사슬을 만든다. 그 고정체의 사슬에서 차수를 기본정리의 (3)과 차수의 곱셈 공식으로 계산하면 단계마다 $2$이고, 이차 탑의 (3)이 근호 $\beta_i$를 준다.
:::

:::hint
$[E : L_{i-1}] = |H_{k-i+1}| = 2^{k-i+1}$, $[E : L_i] = |H_{k-i}| = 2^{k-i}$이고, $[E : L_{i-1}] = [E : L_i]\,[L_i : L_{i-1}]$이다.
:::

:::proof
아래에서 "기본정리의 ($n$)"은 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 ($n$), "분해체의 ($n$)"은 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 ($n$), "고정체의 ($n$)"은 [[fixed-field|고정체]]의 ($n$), "거듭제곱의 ($n$)"은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($n$)이다.

**기본정리의 설정.** 분해체의 (3)의 (iii)에 의해 $E$는 $F$ 위에서 $f$의 분해체이고, (3)의 (iv)에 의해 $f$의 $F$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다. $E$는 $\mathbb{C}$의 부분체이므로 체이고 $F$는 $E$의 부분체이다. 따라서 $E$, $F$, $f$는 기본정리의 설정을 만족한다.

**1.** 기본정리의 (3)에 의해 $G$는 유한군이고 $|G| = [E : F] = 2^k$이다. 따라서 $G$는 [[p-group|p-군]]의 뜻으로 $2$-군이고, [[sylow-subgroup|실로우 p-부분군]]의 (4)에 의해 $p = 2$에 대한 쌍 $(r, m)$은 $r = k$, $m = 1$이다.

$0 \le i \le k$인 정수 $i$마다 명제 $T_i$를 "$G$의 부분군의 열 $H_0, \dots, H_i$로서 $H_0 = \{i_E\}$이고, $1 \le l \le i$이면 $H_{l-1} \subseteq H_l$이며, $0 \le l \le i$이면 $|H_l| = 2^l$인 것이 있다"로 두고 $i$에 대한 귀납으로 보인다.

- $T_0$: [[automorphism-group-of-extension|확대의 자기동형군]]의 (2)의 (ii)에 의해 $\operatorname{Aut}(E/E) = \{i_E\}$이고, 같은 (2)의 (iii)을 $K = E$에 쓰면 이것은 $G$의 부분군이다. 원소가 하나이므로 $|\{i_E\}| = 1 = 2^0$이다.
- $T_i$에서 $T_{i+1}$로($0 \le i < k$): $T_i$의 열 $H_0, \dots, H_i$를 잡는다. $H_i$는 원소가 $2^i$개인 $G$의 부분군이고 $i < i + 1 \le k = r$이므로, [[first-sylow-theorem|실로우 제1 정리]]의 (2)를 $p = 2$, $H = H_i$, 그 항목의 $k$를 $i$, $j$를 $i + 1$로 두고 쓰면 $H_i \subseteq K$이고 원소가 $2^{i+1}$개인 $G$의 부분군 $K$가 있다. $H_{i+1} = K$로 두면 $H_0, \dots, H_{i+1}$이 $T_{i+1}$의 열이다.

따라서 $T_k$가 참이다. 이것은 "그런 열이 있다"는 존재 명제를 $i = 0$부터 $i = k$까지 유한한 단계로 넘긴 것이고, 선택 공리를 쓰지 않는다. $T_k$의 열에서 $H_k \subseteq G$이고 $|H_k| = 2^k = |G|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $H_k = G$이다. 이 열이 (1)의 열이다.

**2.** $0 \le i \le k$이면 $H_{k-i} \subseteq G = \operatorname{Aut}(E/F)$이므로 고정체의 (6)에 의해 $F \subseteq L_i$이고, $L_i$는 $E$의 부분체이며 $F$의 유한 확대이고, $E$는 $L_i$의 유한 확대이다. $E$는 $\mathbb{C}$의 부분체이고 $L_i \subseteq E$이므로 [[subfield|부분체]]의 (5)의 (i)에 의해 $L_i$는 $\mathbb{C}$의 부분체이다.

$H_k = G$이고, $F$는 기본정리의 중간체이므로 기본정리의 (1)을 $K = F$에 쓰면 $L_0 = E^{G} = E^{\operatorname{Aut}(E/F)} = F$이다. 고정체의 (1)에 의해 $L_k = E^{H_0} = E^{\{i_E\}} = E$이다.

$1 \le i \le k$라 하자. $H_{k-i+1}$은 $G$의 부분군이므로 기본정리의 (1)에 의해 $\operatorname{Aut}(E/L_{i-1}) = \operatorname{Aut}(E/E^{H_{k-i+1}}) = H_{k-i+1}$이고, $H_{k-i} \subseteq H_{k-i+1}$이므로 $H_{k-i} \subseteq \operatorname{Aut}(E/L_{i-1})$이다. $E$는 $L_{i-1}$의 유한 확대이므로, 고정체의 (6)을 $L_{i-1}$과 $H_{k-i}$에 쓰면 $L_{i-1} \subseteq E^{H_{k-i}} = L_i$이고 $L_{i-1}$은 체 $L_i$의 부분체이며, $L_i$는 $L_{i-1}$의 유한 확대이고
$$[E : L_{i-1}] = [E : L_i]\,[L_i : L_{i-1}]$$
이다. 기본정리의 (3)에 의해 $[E : L_{i-1}] = [E : E^{H_{k-i+1}}] = |H_{k-i+1}| = 2^{k-i+1}$이고 $[E : L_i] = |H_{k-i}| = 2^{k-i}$이다. 거듭제곱의 (1)의 (i)에 의해 $2^{k-i+1} = 2^{k-i} \cdot 2$이므로
$$2^{k-i} \cdot 2 = 2^{k-i} \cdot [L_i : L_{i-1}]$$
이고, 거듭제곱의 (2)에 의해 $2^{k-i} \ge 1$이어서 $2^{k-i} \ne 0$이므로 [[integer-cancellation|정수의 소거법칙]]에 의해 $[L_i : L_{i-1}] = 2$이다.

**3.** (2)에 의해 $\mathbb{C}$의 부분체의 열 $L_0, \dots, L_k$는 $L_0 = F$이고, $1 \le i \le k$이면 $L_{i-1} \subseteq L_i$, $L_i$는 $L_{i-1}$의 유한 확대이며 $[L_i : L_{i-1}] = 2$이다. 따라서 [[quadratic-tower|이차 탑]]의 (3)을 $r = k$, $K_i = L_i$로 쓰면 복소수의 열 $\beta_1, \dots, \beta_k$가 있어 $L_0, \dots, L_k$와 $\beta_1, \dots, \beta_k$는 $F$의 길이 $k$인 이차 탑이다. 그 꼭대기는 $L_k = E$이다. 이 탑의 꼭대기가 $E$이므로 $E$의 모든 원소는 이차 탑의 정의에 의해 $F$ 위의 이차 탑 안에 있고, 분해체의 (3)의 (iii)에 의해 $R \subseteq E$이다.

**4.** (i) $F \subseteq \operatorname{Con}$이면 [[constructible-iff-in-a-quadratic-tower|작도할 수 있는 점과 이차 탑]]의 (4)를 $K = F$에 쓰면 $F$의 모든 이차 탑의 꼭대기는 $\operatorname{Con}$에 포함된다. (3)의 탑의 꼭대기가 $E$이므로 $E \subseteq \operatorname{Con}$이다.

(ii) $\iota(\mathbb{Q})$는 $\iota(\mathbb{Q})$의 길이 $0$인 이차 탑의 꼭대기이므로, 작도할 수 있는 점과 이차 탑의 (2)에 의해 $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$이다. 따라서 $F = \iota(\mathbb{Q})$이면 (i)에 의해 $E \subseteq \operatorname{Con}$이고, $R \subseteq E$이므로 $f$의 $\mathbb{C}$ 안의 근은 모두 $\operatorname{Con}$의 원소이다.

끝으로 $k = 0$이면 $[E : F] = 1$이다. (2)에서 $L_0 = F$와 $L_k = E$가 같은 체 $L_0$이므로 $E = F$이고, (1)의 열은 $H_0 = H_k$ 하나이므로 $G = \{i_E\}$이다.
:::

## 예시와 반례

:::example[$8$번째 원분체]
$F = \iota(\mathbb{Q})$, $f = X^8 - 1$, $\omega = \omega_8$로 두면, [[cyclotomic-field|원분체]]의 (1)의 (i)에 의해 $E = F(R) = \iota(\mathbb{Q})(\omega)$는 $8$번째 원분체이고, (2)와 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $[E : F] = \varphi(8) = 2^2 \cdot (2 - 1) = 4 = 2^2$입니다. 그래서 $k = 2$입니다.

$\sigma_a$는 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (2)의 것이고, 같은 (2)의 (ii)에 의해 $\sigma_1 = i_E$이며 $[1] \ne [5]$이므로 $\sigma_1 \ne \sigma_5$입니다. $\{[1], [5]\}$가 $U(8)$의 부분군이므로([[cyclotomic-field-examples|원분체의 예]]의 (2)의 (ii)) 원분체의 갈루아 군의 (1)의 군 준동형 $\theta_8 : G \to U(8)$에 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (5)를 쓰면 $\{g \in G : \theta_8(g) \in \{[1], [5]\}\}$는 $G$의 부분군입니다. 원분체의 갈루아 군의 (2)의 (iii)에 의해 $G = \{\sigma_1, \sigma_3, \sigma_5, \sigma_7\}$이고 (2)의 (i)에 의해 $\theta_8(\sigma_a) = [a]$이므로 이 집합은 $\{\sigma_1, \sigma_5\}$이고, 원분체의 예의 (2)의 (iii)에 의해 그 고정체는 $\iota(\mathbb{Q})(i)$입니다. 따라서 $H_0 = \{\sigma_1\}$, $H_1 = \{\sigma_1, \sigma_5\}$, $H_2 = G$는 (1)의 조건을 만족하고, (2)의 사슬은
$$
\begin{aligned}
L_0 = \iota(\mathbb{Q}) &\subseteq L_1 = \iota(\mathbb{Q})(i) \\
&\subseteq L_2 = E
\end{aligned}
$$
입니다. 근호는 $\beta_1 = i$($i^2 = -1 \in L_0$)와 $\beta_2 = \omega$(같은 항목의 (2)의 (i)에 의해 $\omega^2 = i \in L_1$)로 잡을 수 있습니다. $E = \iota(\mathbb{Q})(\omega) \subseteq L_1(\omega) \subseteq E$이므로 $L_2 = L_1(\omega)$입니다. (4)의 (ii)에 의해 $\omega_8 \in \operatorname{Con}$입니다.

$H_1$을 $\{\sigma_1, \sigma_7\}$이나 $\{\sigma_1, \sigma_3\}$으로 바꾸면 가운데 체가 $\iota(\mathbb{Q})(\iota(\sqrt{2}))$나 $\iota(\mathbb{Q})(\iota(\sqrt{2})\,i)$로 바뀝니다. 이 예에서는 (1)의 사슬이 하나로 정해지지 않고, (2)와 (3)은 그 가운데 아무것에나 성립합니다. ($k \le 1$이면 (1)의 사슬은 $\{i_E\} \subseteq G$나 $G$ 하나뿐입니다.)
:::

:::counterexample[$X^3 - 2$의 분해체]
$F = \iota(\mathbb{Q})$, $f = X^3 - \iota(2)$로 두고 $E = F(R)$이라 합시다. $R$은 공집합이 아니므로([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (i)) $w \in R$을 잡으면 $w^3 = 2$이고, [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $w$는 $F$ 위의 어떤 이차 탑 안에도 없습니다. $w \in E$이므로 (3)에 의해 $[E : F]$는 $2^k$ 꼴이 아닙니다. 또 [[constructible-iff-in-a-quadratic-tower|작도할 수 있는 점과 이차 탑]]의 (1)에 의해 $w \notin \operatorname{Con}$입니다. 차수가 $2$의 거듭제곱이라는 가정이 없으면 (3), (4)의 결론이 성립하지 않는 예입니다.
:::

## 확인 질문

:::check[$f$의 근이 모두 $F$에 있으면 (1)–(3)은 어떻게 되는가?]
$R \subseteq F$이면 $F$는 $F \subseteq F$, $R \subseteq F$인 $\mathbb{C}$의 부분체이므로 $F(R)$의 정의(ℂ 안의 분해체의 (3)의 (ii))에 의해 $F(R) \subseteq F$이고, $F \subseteq F(R)$이므로 $E = F$입니다. 그러면 $[E : F] = 1 = 2^0$이어서 $k = 0$이고, (1)의 열은 $H_0 = G = \{i_E\}$ 하나이며, (3)의 이차 탑은 길이 $0$인 탑 $L_0 = F$입니다. (4)의 (i)은 "$F \subseteq \operatorname{Con}$이면 $F \subseteq \operatorname{Con}$"이 됩니다.
:::

:::check[$k = 1$이면 $E$는 어떤 꼴인가?]
(3)에 의해 $F$의 길이 $1$인 이차 탑 $L_0 = F$, $L_1 = E$와 $\beta_1$이 있으므로, $\beta_1^2 \in F$이고 $E = F(\beta_1)$입니다. (2)에 의해 $[E : F] = 2$이므로 [[quadratic-tower|이차 탑]]의 (2)에 의해 $\beta_1 \notin F$입니다. 곧 $E$는 $F$에 $F$의 원소의 제곱근 하나를 붙인 체이고, 그 제곱근은 $F$에 들지 않습니다.
:::
