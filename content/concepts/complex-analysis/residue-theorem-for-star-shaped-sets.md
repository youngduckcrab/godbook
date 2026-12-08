---
title: 별 모양 열린집합의 유수 정리
title_en: Residue Theorem for Star-Shaped Open Sets
aliases: [유수 정리, residue theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "G 가 별 모양 열린집합이고 z_1, …, z_n 이 G 의 서로 다른 점이며 f 가 G 에서 그 점들을 뺀 집합 위의 정칙함수이면, 상이 그 집합에 드는 모든 닫힌 경로열 Γ 에서 ∫_Γ f 는 Res(f, z_k) 와 ∫_Γ (z − z_k)^{−1} dz 의 곱을 k 에 대해 더한 것과 같다. 증명은 각 z_k 에서의 로랑 전개의 음의 거듭제곱 부분을 f 에서 빼서 G 전체의 정칙함수를 만들고 별 모양 열린집합의 코시 정리를 쓴다."
requires: [residue, principal-part, isolated-singularity, laurent-expansion-on-punctured-disk, cauchy-theorem-for-star-shaped-sets, star-shaped-open-set, integrals-over-circles, path-in-the-complex-plane, path-integral, complex-finite-sum, finite-set, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, open-ball, open-set-in-metric-space, complex-derivative, complex-derivative-rules, computing-residues, complex-exponential-function, definition-of-pi]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Theorem 5.3.2 와 증명, Figure 5.1 (p.132); 3.2절, Theorem 3.2.13 (p.68)"
    checked: original
    note: "출처 Theorem 5.3.2(p.132)는 U 가 열린집합, S ⊂ U 가 유한집합, Γ 가 U \\ S 의 순환(cycle)으로서 U 에서 0 과 호몰로지이고 f : U \\ S → ℂ 가 정칙이면 (2πi)^{−1}∫_Γ f = Σ_{p∈S} n(Γ; p) Res(f; p) 라는 것이다. 증명은 서로 만나지 않는 닫힌 원판들을 S 의 점 둘레에 잡고, 순환 Λ = Γ − Σ n(Γ; w_j)∂Δ_{r_j}(w_j) 가 U \\ S 에서 0 과 호몰로지임을 감는 수로 보인 뒤 호몰로지판 코시 정리(Theorem 4.2.3)를 쓴다. 이 항목은 감는 수를 쓰지 않고 이 사이트에는 호몰로지판 코시 정리가 없으므로, 이 항목은 U 를 별 모양 열린집합으로 좁히고 n(Γ; p) 대신 그 정의식의 적분 ∫_Γ (z − p)^{−1} dz 를 그대로 진술에 둔다(2πi n(Γ; p) 와 같은 수이다). 증명은 원판들 대신 각 점에서의 주요부 h_k 를 빼서 G 전체의 정칙함수를 만들고 별 모양 열린집합의 코시 정리를 쓰며, ∫_Γ h_k 는 주요부의 닫힌 경로열 위의 적분 공식으로 계산한다. Figure 5.1 의 설명은 n(Γ; w_3) = 2 처럼 한 점을 두 번 도는 순환을 보인다. 예시 '같은 원을 두 번 도는 경로열' 은 같은 상황을 원 두 개로 만든다. 증명에 쓰는 별 모양 열린집합의 코시 정리는 출처 Theorem 3.2.13(Cauchy's theorem for star-like domains, p.68)과 같은 내용이다."
  - ref: beck-first-course-complex-analysis
    loc: "Residues 절, Theorem residuethm 과 증명, Figure residuethmpic, source/sec_residues.ptx:41–98; 9장 연습문제, source/exercises-chap9.ptx:194–244, 245–255, 359–377"
    checked: original
    note: "출처 Theorem residuethm(41–57줄)은 f 가 영역 G 에서 고립 특이점을 빼고 정칙이고, γ 가 특이점을 지나지 않는 양의 방향의 단순 닫힌 조각마다 매끄러운 경로이며 G 에서 0 과 호모토픽(γ ∼_G 0)이면, γ 안의 특이점은 유한 개이고 ∫_γ f = 2πi Σ_k Res_{z=z_k}(f(z)) 라는 것이다(합은 γ 안의 특이점에 대한 것). 증명(58–86줄)은 γ 안의 특이점의 집합 S 가 닫혀 있고 유계이며 S 의 점이 S 에서 고립되어 있다고 하고, 그 고립성의 근거로 영점의 분류 정리(classificationzeros)를 인용한다. 출처의 정리는 특이점이 고립되어 있다는 것을 가정('except for isolated singularities')에 둔다. 그 뒤 연습문제 ex_compactAndIsolated 로 S 가 유한하다고 하고, 나머지는 γ 를 특이점 둘레의 닫힌 곡선으로 '나누고' 원으로 바꾼다는 개요와 그림이다. 'γ 안'과 '양의 방향의 단순 닫힌 경로'는 조르당 곡선 정리에 기대는 말이다. 이 항목은 특이점의 목록을 가정에 두고, 'γ 안' 대신 ∫_Γ (z − z_k)^{−1} dz 의 값을 쓴다. 9장 연습문제(245–255줄)는 유수 정리로 코시 적분 공식들을 다시 증명하라는 것이고, 예시 '한 특이점만 도는 원' 은 9장 연습문제(194–244줄)의 ∫_{C[i,2]} dz/(z(z² + z − 2)) 처럼 분모가 일차 인수로 나뉘는 함수의 단순극의 유수로 원 위의 적분을 구한다는 점에서 같은 발상이다. 연습문제(359–377줄)는 정함수 f 와 |a|, |b| < R 에서 ∫_{C[0,R]} f/((z − a)(z − b)) 를 계산해 리우빌 정리를 다시 증명하라는 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
"$p$에 대해 별 모양"과 별 모양 열린집합은 [[star-shaped-open-set|별 모양 열린집합]]의 것이고, 고립 특이점은 [[isolated-singularity|고립 특이점]], 유수 $\operatorname{Res}$는 [[residue|유수]]의 것이다. 닫힌 경로열과 그 상은 [[path-in-the-complex-plane|경로]], 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이고, 복소수의 유한 합은 [[complex-finite-sum]], 유한집합은 [[finite-set]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

$G$를 $(\mathbb{C}, d)$의 열린집합이라 하고, $p \in G$이며 $G$가 $p$에 대해 별 모양이라 하자. $n$을 $0$ 이상인 정수, $z_1, \dots, z_n$을 $G$의 서로 다른 점이라 하고 $Z = \{z_1, \dots, z_n\}$으로 두자($n = 0$이면 $Z = \emptyset$). $f : G - Z \to \mathbb{C}$를 정칙함수라 하자. [[isolated-singularity|고립 특이점]]의 (6)에 의해 각 $z_k$는 $f$의 고립 특이점이므로 $\operatorname{Res}(f, z_k)$가 정해진다.

$\Gamma$가 상이 $G - Z$의 부분집합인 닫힌 경로열이면, 각 $k$에서 $z$에서의 값이 $(z - z_k)^{-1}$인 함수 $\mathbb{C} - \{z_k\} \to \mathbb{C}$는 연속이고 $\Gamma$의 상은 $z_k$를 원소로 갖지 않으므로 $\int_\Gamma (z - z_k)^{-1}\,dz$가 정해지며,
$$
\int_\Gamma f = \sum_{k=1}^{n} \operatorname{Res}(f, z_k) \int_\Gamma \frac{1}{z - z_k}\,dz
$$
이다. $n = 0$이면 오른쪽은 빈 합 $0$이다.
:::

:::english
"Star-shaped with respect to $p$" and star-shaped open sets are those of the entry on star-shaped open sets; isolated singularities are those of the entry on isolated singularities, and residues $\operatorname{Res}$ those of the entry on residues. Closed path chains and their images are those of the entry on paths, path integrals over path chains those of the entry on path integrals, finite sums of complex numbers those of the entry on complex finite sums, and finite sets those of the entry on finite sets. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and powers (negative integer exponents only for nonzero complex numbers) those of the entry on powers of a complex number. The metric of $\mathbb{C}$ is that of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative.

Let $G$ be an open set of $(\mathbb{C}, d)$, $p \in G$, and suppose $G$ is star-shaped with respect to $p$. Let $n$ be a nonnegative integer, $z_1, \dots, z_n$ distinct points of $G$, and $Z = \{z_1, \dots, z_n\}$ ($Z = \emptyset$ if $n = 0$). Let $f : G - Z \to \mathbb{C}$ be a holomorphic function. By (6) of the entry on isolated singularities, each $z_k$ is an isolated singularity of $f$, so $\operatorname{Res}(f, z_k)$ is defined.

If $\Gamma$ is a closed path chain whose image is a subset of $G - Z$, then for each $k$ the function $\mathbb{C} - \{z_k\} \to \mathbb{C}$ whose value at $z$ is $(z - z_k)^{-1}$ is continuous and the image of $\Gamma$ does not contain $z_k$, so $\int_\Gamma (z - z_k)^{-1}\,dz$ is defined, and
$$
\int_\Gamma f = \sum_{k=1}^{n} \operatorname{Res}(f, z_k) \int_\Gamma \frac{1}{z - z_k}\,dz.
$$
If $n = 0$, the right side is the empty sum $0$.
:::

## 직관

$f$에서 각 특이점 $z_k$의 "나쁜 부분"을 떼어 내면 $G$ 전체의 정칙함수가 남고, 그 적분은 코시 정리로 $0$입니다. 나쁜 부분이란 $z_k$에서의 [[principal-part|주요부]], 곧 로랑 전개의 음의 거듭제곱 부분 $\sum_j d_j (z - z_k)^{-j}$입니다. 이것은 $z_k$를 뺀 평면 전체에서 정칙인데, 닫힌 경로를 따라 적분하면 $j \ge 2$인 항은 원시함수가 있어 사라지고 $j = 1$인 항 $d_1 (z - z_k)^{-1}$만 남습니다. $d_1$이 유수이므로 $\int_\Gamma f$는 유수에 $\int_\Gamma (z - z_k)^{-1}\,dz$를 곱해 더한 것이 됩니다.

$\int_\Gamma (z - z_k)^{-1}\,dz$는 $\Gamma$가 $z_k$ 둘레를 방향까지 쳐서 몇 번 도는지를 $2\pi i$배로 잰 수로 생각할 수 있습니다. 이 사이트는 그 수에 따로 이름을 붙이지 않고 적분 그대로 씁니다. 원 경로라면 [[integrals-over-circles|원 위의 적분]]의 (3), (4)에 의해 $z_k$가 원 안에 있으면 $2\pi i$, 밖에 있으면 $0$입니다. 그래서 "경로 안의 특이점의 유수만 더한다"는 익숙한 꼴이 원 위에서 나옵니다. $\Gamma$가 같은 원을 두 번 돌면 그 수는 $4\pi i$가 됩니다(아래 예시).

$G$가 별 모양이라는 가정은 마지막에 코시 정리를 쓰는 데만 씁니다. 이 가정을 빼면 $G$의 "구멍"을 도는 경로에서 등식이 깨질 수 있습니다(아래 반례).

## 증명

:::idea
$f$에서 각 특이점 $z_k$의 주요부 $h_k$를 모두 빼면, 주요부를 빼면 제거가능하다는 것에 의해 $z_k$에서 값을 채워 $G$ 전체의 정칙함수가 되고, 코시 정리로 그 적분은 $0$입니다. 남은 $\int_\Gamma h_k$는 주요부의 닫힌 경로열 위의 적분 공식으로 $\operatorname{Res}(f, z_k) \int_\Gamma (z - z_k)^{-1}\,dz$입니다.
:::

:::hint
$z_k$에서 채울 때는 $G_k = G - (Z - \{z_k\})$ 위에서 $f - h_k$를 채운 함수에서 나머지 $h_j$($j \ne k$)를 빼고, 이것이 $G - Z$에서 $f - (h_1 + \dots + h_n)$과 같다는 것을 봅니다.
:::

:::proof
$n = 0$이면 $Z = \emptyset$이고 $f$는 $G$ 위의 정칙함수이므로, [[cauchy-theorem-for-star-shaped-sets|별 모양 열린집합의 코시 정리]]의 (3)에 의해 $\int_\Gamma f = 0$이고 이것이 진술입니다. 아래에서는 $n \ge 1$이라 합니다.

**준비.** $k = 1, \dots, n$마다 $G_k = G - (Z - \{z_k\})$로 두면, [[isolated-singularity|고립 특이점]]의 (6)에 의해 $G_k$는 $z_k$를 원소로 갖는 열린집합이고 $G_k - \{z_k\} = G - Z$입니다. $\operatorname{Res}(f, z_k)$는 $f$를 $G_k - \{z_k\}$ 위의 함수로 본 유수이고, $f$의 $z_k$에서의 로랑 계수의 첫째 음의 계수 $d^{(k)}_1$입니다([[residue|유수]]의 정의). $f$의 $z_k$에서의 주요부를 $h_k : \mathbb{C} - \{z_k\} \to \mathbb{C}$라 합시다([[principal-part|주요부]]. 여기서도 $f$는 $G_k - \{z_k\}$ 위의 함수로 봅니다). 주요부의 (1)에 의해 $h_k$는 정칙함수입니다.

**1단계: 주요부를 빼고 채우기.** 주요부의 (3)에 의해 $z$에서의 값이 $f(z) - h_k(z)$인 함수 $G - Z \to \mathbb{C}$는 정칙함수이고 $z_k$를 제거가능 특이점으로 가집니다. 그것을 $z_k$에서 채운 함수를 $F_k : G_k \to \mathbb{C}$라 하면 $F_k$는 정칙이고 $G - Z$의 모든 $z$에서 $F_k(z) = f(z) - h_k(z)$입니다.

**2단계: $G$ 전체의 정칙함수.** $j = 1, \dots, n$에서 $G - Z \subseteq \mathbb{C} - \{z_j\}$이고 $G - Z$는 열린집합이므로 $h_j|_{G - Z}$는 정칙입니다([[complex-derivative|복소 미분]]의 (4)의 (i)). $z \in G - Z$에서의 값이
$$
\varphi(z) = f(z) - \sum_{j=1}^{n} h_j(z)
$$
인 함수 $\varphi : G - Z \to \mathbb{C}$는 정칙함수입니다. 정칙함수의 유한 합이 정칙이라는 것은 [[complex-finite-sum]]의 (2)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)로 더하는 함수의 개수에 대한 귀납으로 나옵니다.

$k$를 하나 고정합니다. $j = 1, \dots, n$과 $z \in G_k$에서 $u_j(z)$를 $j \ne k$이면 $h_j(z)$로, $j = k$이면 $0$으로 둡니다(이 증명 안의 이름. $j \ne k$이면 $z_j \notin G_k$라 $z \ne z_j$이므로 $h_j(z)$가 정해집니다). 각 $u_j : G_k \to \mathbb{C}$는 정칙이므로(복소 미분의 (4)의 (i), 상수함수는 (5)), $z \in G_k$에서의 값이
$$
\psi_k(z) = F_k(z) - \sum_{j=1}^{n} u_j(z)
$$
인 함수 $\psi_k : G_k \to \mathbb{C}$는 정칙함수입니다. $z \in G - Z$이면 복소수 $h_j(z) - u_j(z)$는 $j = k$에서 $h_k(z)$이고 $j \ne k$에서 $0$이므로, 그 합을 $j = k$의 앞과 뒤로 쪼개면(complex-finite-sum 의 (3)) 앞뒤의 합은 모든 항이 $0$인 합이라 $0$이고(같은 항목의 (4)) 가운데 한 항이 남아(같은 항목의 (2))
$$
\sum_{j=1}^{n} h_j(z) - \sum_{j=1}^{n} u_j(z) = h_k(z)
$$
입니다(같은 항목의 (4)의 차의 선형성). 따라서 1단계와 함께
$$
\begin{aligned}
\psi_k(z) &= f(z) - h_k(z) - \sum_{j=1}^{n} u_j(z) \\
&= f(z) - \sum_{j=1}^{n} h_j(z) = \varphi(z)
\end{aligned}
$$
입니다.

이제 $\Phi : G \to \mathbb{C}$를 $z \in G - Z$에서 $\Phi(z) = \varphi(z)$로, $k = 1, \dots, n$에서 $\Phi(z_k) = \psi_k(z_k)$로 정합니다. $z_k$들은 서로 다르므로 잘 정해집니다. $G_k$의 점은 $z_k$이거나 $G - Z$의 점이므로 방금 본 것에서 $\Phi|_{G_k} = \psi_k$이고, $\Phi|_{G - Z} = \varphi$입니다. $G$의 점 $w$를 잡습니다. $w \in G - Z$이면 $G - Z$는 $w$를 품는 열린집합이고 $\Phi|_{G - Z}$가 $w$에서 복소 미분가능하므로 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $\Phi$는 $w$에서 복소 미분가능합니다. $w = z_k$이면 열린집합 $G_k$에 대해 같은 논법을 씁니다. 따라서 $\Phi$는 $G$ 위의 정칙함수입니다.

**3단계: 코시 정리.** [[cauchy-theorem-for-star-shaped-sets|별 모양 열린집합의 코시 정리]]의 (3)((2)의 (가))에 의해 $\int_\Gamma \Phi = 0$입니다. $\Gamma$의 상은 $G - Z$의 부분집합이고 거기서 $\Phi = \varphi$이므로, [[path-integral|경로 적분]]의 (1)(상 위의 값)에 의해 $\int_\Gamma \varphi = 0$입니다. $G - Z$에서 $f = \varphi + \sum_{j} h_j$이고 이 함수들은 모두 $\Gamma$의 각 경로의 상 위에서 연속이므로(정칙함수는 연속, 복소 미분의 (3)), 경로 적분의 (1)의 선형성과 더하는 함수의 개수에 대한 귀납으로
$$
\int_\Gamma f = \int_\Gamma \varphi + \sum_{k=1}^{n} \int_\Gamma h_k = \sum_{k=1}^{n} \int_\Gamma h_k
$$
입니다.

**4단계: $\int_\Gamma h_k$.** $\Gamma$의 상은 $G - Z$의 부분집합이라 $z_k$를 원소로 갖지 않으므로, [[principal-part|주요부]]의 (4)에 의해 $z$에서의 값이 $(z - z_k)^{-1}$인 함수 $\mathbb{C} - \{z_k\} \to \mathbb{C}$는 $\Gamma$의 각 경로의 상 위에서 연속이고(진술의 첫 문장도 이것으로 성립합니다)
$$
\begin{aligned}
\int_\Gamma h_k &= d^{(k)}_1 \int_\Gamma (z - z_k)^{-1}\,dz \\
&= \operatorname{Res}(f, z_k) \int_\Gamma \frac{1}{z - z_k}\,dz
\end{aligned}
$$
입니다. 3단계의 식에 넣으면 진술의 등식을 얻습니다.
:::

## 예시와 반례

:::example[한 특이점만 도는 원]
$z$에서의 값이 $1/(z(z - 1))$인 함수 $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 정칙함수입니다. $0$에서는 $f = g/z$, $g(z) = 1/(z - 1)$($g$는 $\mathbb{C} - \{1\}$ 위의 정칙함수)이므로 [[computing-residues|유수의 계산]]의 (1)에 의해 $\operatorname{Res}(f, 0) = g(0) = -1$이고, $1$에서는 $f = g_1/(z - 1)$, $g_1(z) = 1/z$이므로 $\operatorname{Res}(f, 1) = g_1(1) = 1$입니다. $G = \mathbb{C}$는 $0$에 대해 별 모양입니다([[star-shaped-open-set|별 모양 열린집합]]의 (1)).

$\Gamma = (\gamma_{1, 1/2})$로 두면 그 상은 $|z - 1| = 1/2$인 점들이라 $0$과 $1$을 품지 않습니다. [[integrals-over-circles|원 위의 적분]]에 의해 $|0 - 1| = 1 > 1/2$이므로 $\int_\Gamma z^{-1}\,dz = 0$이고((4)), $\int_\Gamma (z - 1)^{-1}\,dz = 2\pi i$입니다((1)). 따라서
$$
\int_{\gamma_{1,1/2}} f = (-1) \cdot 0 + 1 \cdot 2\pi i = 2\pi i
$$
입니다. 원 $\gamma_{0,2}$는 두 점을 모두 돌므로 $\int_{\gamma_{0,2}} f = (-1 + 1) \cdot 2\pi i = 0$입니다.
:::

:::example[같은 원을 두 번 도는 경로열]
$\gamma_{0,1}$의 끝점 $\gamma_{0,1}(2\pi) = 1$은 시작점 $\gamma_{0,1}(0) = 1$과 같으므로 $\Gamma = (\gamma_{0,1}, \gamma_{0,1})$은 닫힌 경로열입니다. $z$에서의 값이 $\exp(z)/z$인 함수 $f : \mathbb{C} - \{0\} \to \mathbb{C}$는 [[computing-residues|유수의 계산]]의 (1)($g = \exp$, $m = 1$)에 의해 $\operatorname{Res}(f, 0) = \exp(0) = 1$입니다. $\int_\Gamma z^{-1}\,dz = 2\pi i + 2\pi i = 4\pi i$이므로 유수 정리에 의해 $\int_\Gamma f = 4\pi i$입니다. 경로가 특이점을 "안에 두는지"가 아니라 $\int_\Gamma (z - z_k)^{-1}\,dz$의 값이 몇 배를 더할지 정합니다.
:::

:::counterexample[별 모양이 아닌 열린집합]
$G = \mathbb{C} - \{0\}$은 열린집합이지만 어느 점에 대해서도 별 모양이 아닙니다. $G$의 점 $p$와 $-p$를 잇는 선분은 $0$을 지나기 때문입니다. $Z = \emptyset$으로 두고 $f(z) = 1/z$인 $f : G \to \mathbb{C}$를 보면 $f$는 정칙함수인데, 상이 $G$의 부분집합인 닫힌 경로 $\gamma_{0,1}$에서 [[integrals-over-circles|원 위의 적분]]의 (1)에 의해 $\int_{\gamma_{0,1}} f = 2\pi i \ne 0$입니다. 진술의 오른쪽은 빈 합 $0$이므로, $G$가 별 모양이라는 가정을 빼면 등식이 깨집니다. $G = \mathbb{C}$, $Z = \{0\}$으로 보면 같은 함수에 정리가 그대로 쓰여 $\int_{\gamma_{0,1}} f = \operatorname{Res}(f, 0) \cdot 2\pi i = 2\pi i$입니다.
:::

## 확인 질문

:::check[$\Gamma$의 상이 어떤 $z_k$를 지나면 정리를 쓸 수 있는가?]
쓸 수 없습니다. 그때는 $\Gamma$의 상이 $G - Z$의 부분집합이 아니어서 $f$가 상 위에서 정의되지 않고, $\int_\Gamma (z - z_k)^{-1}\,dz$도 정해지지 않습니다. 정리는 상이 특이점을 피하는 닫힌 경로열에서만 말합니다.
:::

:::check[유수 정리로 원 $\gamma_{a,r}$ 위의 $\int_{\gamma_{a,r}} f$를 구하려면 $G$로 무엇을 잡으면 되는가?]
$f$가 원을 품는 어떤 열린 원판 $B(a, R)$($R > r$)에서 유한 개의 점 $z_1, \dots, z_n$을 뺀 곳의 정칙함수이고 그 점들이 원 위에 없다면($|z_k - a| \ne r$), 그 원판을 $G$로 잡습니다. 원판은 중심에 대해 별 모양이고([[star-shaped-open-set|별 모양 열린집합]]의 (1)), 원 위의 $\int_{\gamma_{a,r}} (z - z_k)^{-1}\,dz$는 원 위의 적분의 (3), (4)에 의해 $|z_k - a| < r$이면 $2\pi i$, $|z_k - a| > r$이면 $0$입니다. 그러면 $\int_{\gamma_{a,r}} f$는 원 안의 특이점에서의 유수의 합의 $2\pi i$배입니다.
:::
