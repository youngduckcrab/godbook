---
title: 유한 아벨군의 푸리에 변환의 예
title_en: Examples of Fourier Transforms on Finite Abelian Groups
aliases: [부분군의 지시함수의 푸리에 변환, 구간의 푸리에 계수, Fourier transform of a subgroup, Fourier coefficients of an interval]
kind: proposition
field: combinatorics
msc: ["43A25", "11B30"]
level: undergrad
summary: 한 점과 군 전체, 부분군과 그 잉여류, 법 N 의 정수의 구간, ℤ₂ 위의 n 차원 공간에서 0 과 좌표벡터를 모은 집합의 푸리에 변환을 끝까지 계산한다. 부분군의 계수는 그 위에서 자명한 지표에만 있고, 구간의 계수는 사인의 비이다.
requires: [fourier-transform-on-finite-abelian-group, parseval-and-convolution-on-finite-abelian-group, group, number-groups, subgroup, left-coset, dual-group-of-finite-abelian-group, dual-group-examples, linear-characters, orthogonality-of-characters-of-abelian-groups, function-space-on-a-finite-set, indicator-function, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, finite-sum-of-reals, complex-finite-sum, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, roots-of-unity, cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, integers-modulo-n, number-of-elements-is-unique, vector-space-over-a-field, basis-over-a-field]
proof: full
sources:
  - ref: green-finite-field-models
    loc: "2. Notation and Basic Definitions, p. 3; 3. Uniformity, Lemma 3.4 와 그 증명, p. 5–6"
    checked: original
    note: "출처는 원소가 p 개인 체 위의 벡터공간의 지표와 지시함수의 푸리에 변환을 정하고, Lemma 3.4 의 증명에서 0 이 아닌 진동수가 생성하는 직선에 수직인 부분공간 H 의 잉여류로 공간을 나누어 계수를 적고, H 의 지시함수를 |H| 로 나눈 함수의 계수가 그 진동수에서 1 이라는 것을 쓴다. 뒤의 것이 (2)의 (ii)의 특별한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이라 하자. 지표군 $\widehat{G}$와 $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], 푸리에 변환과 읽는 약속은 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]], 한 점의 함수 $e_a$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]], $a + H$는 [[left-coset|왼쪽 잉여류]]의 (8)의 것이다.

다음이 성립한다.

1. (한 점과 전체) $a \in G$이면 모든 $\lambda \in \widehat{G}$에서 $\widehat{e_a}(\lambda) = \overline{\lambda(a)}$이고, 특히 $|\widehat{e_a}(\lambda)| = 1$이다. $\widehat{\chi_G}(u_G) = |G|$이고, $u_G$가 아닌 모든 $\lambda \in \widehat{G}$에서 $\widehat{\chi_G}(\lambda) = 0$이다.
2. (부분군과 잉여류) $H$가 $G$의 [[subgroup|부분군]]이라 하고
   $$
   \begin{aligned}
   H^{\perp} = \{\lambda \in \widehat{G} : {}&\text{모든 } h \in H \text{에서} \\
   &\lambda(h) = 1\}
   \end{aligned}
   $$
   로 두자. 기호 $H^{\perp}$는 이 항목 안에서 쓰는 이름이고, 내적공간의 직교 여공간이 아니다.
   - (i) $H^{\perp}$는 $\widehat{G}$의 부분군이고 $|H^{\perp}| = \frac{|G|}{|H|}$이다. $x \in G$에 대하여 $x \in H$인 것은 정확히 모든 $\lambda \in H^{\perp}$에서 $\lambda(x) = 1$일 때이다.
   - (ii) $a \in G$이고 $\lambda \in \widehat{G}$이면
     $$
     \begin{aligned}
     &\widehat{\chi_{a + H}}(\lambda) \\
     &\quad = \begin{cases} |H|\,\overline{\lambda(a)} & (\lambda \in H^{\perp}), \\ 0 & (\lambda \notin H^{\perp}) \end{cases}
     \end{aligned}
     $$
     이다. 특히 $\widehat{\chi_H}(\lambda)$는 $\lambda \in H^{\perp}$이면 $|H|$이고 아니면 $0$이다.
3. (법 $N$의 정수의 구간) $N$과 $L$이 $1 \le L \le N$인 정수이고 $G = \mathbb{Z}_N$이며 $I = \{[0], [1], \dots, [L - 1]\}$이라 하자. 정수 $r$에 대한 $\lambda_r$는 [[dual-group-examples|지표군의 예]]의 (1)의 것이다. $N \mid r$이면 $\widehat{\chi_I}(\lambda_r) = L$이다. $N \nmid r$이면 $\sin\frac{\pi r}{N} \ne 0$이고
   $$
   \begin{aligned}
   \widehat{\chi_I}(\lambda_r) &= \frac{1 - \omega_N^{-rL}}{1 - \omega_N^{-r}}, \\
   |\widehat{\chi_I}(\lambda_r)| &= \frac{\bigl|\sin\frac{\pi rL}{N}\bigr|}{\bigl|\sin\frac{\pi r}{N}\bigr|} \\
   &\le \frac{1}{\bigl|\sin\frac{\pi r}{N}\bigr|}
   \end{aligned}
   $$
   이다.
4. ($0$과 좌표벡터) $n$이 자연수이고 $G = (\mathbb{Z}_2)^n$이며, $r \in G$에 대한 $\psi_r$가 유한 아벨군 위의 푸리에 변환의 (7)의 지표라 하자. $e_1, \dots, e_n$이 [[basis-over-a-field|체 위의 기저와 좌표]]의 표준기저이고 $D = \{0, e_1, \dots, e_n\}$이라 하자. $r$의 성분 가운데 $[1]$인 것의 개수를 $w(r)$로 쓰면
   $$
   \widehat{\chi_D}(\psi_r) = n + 1 - 2w(r)
   $$
   이다.
:::

:::english
Let $G$ be a finite abelian group written additively. The character group $\widehat{G}$ and $u_G$ are as in the entry on the character group of a finite abelian group, the Fourier transform and the reading convention are as in the entry on the Fourier transform on a finite abelian group, the one-point function $e_a$ is as in the entry on function spaces on a finite set, the indicator function $\chi_A$ is as in the entry on indicator functions, and $a + H$ is as in (8) of the entry on left cosets.

The following hold.

1. (One point and the whole group) If $a \in G$, then $\widehat{e_a}(\lambda) = \overline{\lambda(a)}$ for all $\lambda \in \widehat{G}$, and in particular $|\widehat{e_a}(\lambda)| = 1$. We have $\widehat{\chi_G}(u_G) = |G|$, and $\widehat{\chi_G}(\lambda) = 0$ for all $\lambda \in \widehat{G}$ other than $u_G$.
2. (Subgroups and cosets) Let $H$ be a subgroup of $G$ and put
   $$
   \begin{aligned}
   H^{\perp} = \{\lambda \in \widehat{G} : {}&\lambda(h) = 1 \\
   &\text{for all } h \in H\}.
   \end{aligned}
   $$
   The symbol $H^{\perp}$ is a name used within this entry, and is not the orthogonal complement in an inner product space.
   - (i) $H^{\perp}$ is a subgroup of $\widehat{G}$ and $|H^{\perp}| = \frac{|G|}{|H|}$. For $x \in G$ we have $x \in H$ exactly when $\lambda(x) = 1$ for all $\lambda \in H^{\perp}$.
   - (ii) If $a \in G$ and $\lambda \in \widehat{G}$, then
     $$
     \begin{aligned}
     &\widehat{\chi_{a + H}}(\lambda) \\
     &\quad = \begin{cases} |H|\,\overline{\lambda(a)} & (\lambda \in H^{\perp}), \\ 0 & (\lambda \notin H^{\perp}). \end{cases}
     \end{aligned}
     $$
     In particular $\widehat{\chi_H}(\lambda)$ is $|H|$ if $\lambda \in H^{\perp}$ and $0$ otherwise.
3. (Intervals in the integers modulo $N$) Let $N$ and $L$ be integers with $1 \le L \le N$, $G = \mathbb{Z}_N$ and $I = \{[0], [1], \dots, [L - 1]\}$. For an integer $r$, $\lambda_r$ is as in (1) of the entry on examples of character groups. If $N \mid r$, then $\widehat{\chi_I}(\lambda_r) = L$. If $N \nmid r$, then $\sin\frac{\pi r}{N} \ne 0$ and
   $$
   \begin{aligned}
   \widehat{\chi_I}(\lambda_r) &= \frac{1 - \omega_N^{-rL}}{1 - \omega_N^{-r}}, \\
   |\widehat{\chi_I}(\lambda_r)| &= \frac{\bigl|\sin\frac{\pi rL}{N}\bigr|}{\bigl|\sin\frac{\pi r}{N}\bigr|} \\
   &\le \frac{1}{\bigl|\sin\frac{\pi r}{N}\bigr|}.
   \end{aligned}
   $$
4. ($0$ and the coordinate vectors) Let $n$ be a natural number, $G = (\mathbb{Z}_2)^n$, and for $r \in G$ let $\psi_r$ be the character in (7) of the entry on the Fourier transform on a finite abelian group. Let $e_1, \dots, e_n$ be the standard basis of the entry on bases and coordinates over a field, and $D = \{0, e_1, \dots, e_n\}$. Writing $w(r)$ for the number of components of $r$ equal to $[1]$, we have
   $$
   \widehat{\chi_D}(\psi_r) = n + 1 - 2w(r).
   $$
:::

## 직관

네 가지 예는 계수가 퍼지는 모양이 서로 다릅니다. 한 점은 모든 지표에서 계수의 크기가 같고, 군 전체는 자명한 지표에만 계수가 있습니다. 두 예는 서로 반대쪽 끝에 있고, 부분군은 그 사이를 잇습니다. $H$의 원소가 $|H|$개이면 계수가 $0$이 아닌 지표가 $\frac{|G|}{|H|}$개이므로, 두 수의 곱은 언제나 $|G|$입니다.

부분군의 계수가 $|H|$와 $0$ 둘뿐인 까닭은 지표가 준동형이기 때문입니다. $\lambda$가 $H$ 위에서 늘 $1$이면 화살표 $|H|$개가 모두 같은 방향이고, 한 원소에서라도 $1$이 아니면 화살표들이 원 위에 고르게 놓여 완전히 지워집니다.

구간에서는 화살표들이 원을 다 돌지 못하고 끝날 수 있어, 자명하지 않은 지표에서도 지워지지 않은 몫이 남곤 합니다. 화살표가 한 걸음에 $\frac{r}{N}$바퀴씩 돌므로, $r$가 $0$에 가까우면 천천히 돌아 합이 클 수 있고, $r$가 $\frac{N}{2}$에 가까우면 이웃한 화살표끼리 거의 반대 방향이라 합의 크기가 $1$을 많이 넘지 못합니다. (3)의 사인의 비가 그것을 정확히 적은 것입니다.

## 증명

:::idea
(1)은 정의에 넣는다. (2)는 지표를 $H$로 제한한 것이 $H$의 지표라는 것과 직교 관계에서 나오고, $H^{\perp}$의 원소의 개수는 파스발 등식으로 센다. (3)은 등비합이고, (4)는 $D$의 원소마다 $\psi_r$의 값이 $1$인지 $-1$인지 센다.
:::

:::hint
(2)에서 $\widehat{\chi_H}$의 값은 $|H|$와 $0$뿐이다. 그 절댓값의 제곱의 합을 파스발 등식의 값과 견주어 보라.
:::

:::hint
(3)의 절댓값은 $|1 - \exp(i\theta)|^2 = 2 - 2\cos\theta$와 배각 공식으로 구한다.
:::

:::proof
**(1)** $\widehat{e_a}(\lambda) = \sum_{x \in G} e_a(x)\,\overline{\lambda(x)}$에서 $x = a$인 항만 남으므로([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)) $\widehat{e_a}(\lambda) = \overline{\lambda(a)}$이고 그 절댓값은 $1$이다. $\widehat{\chi_G}(\lambda) = \sum_{x \in G} \overline{\lambda}(x)$이고 $\overline{\lambda} = u_G$인 것은 정확히 $\lambda = u_G$일 때이므로, [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (1)에 의해 나머지가 나온다.

**(2)** (ii)를 $a = 0$에서 먼저 보인다. $\lambda \in \widehat{G}$이면 $\overline{\lambda}$를 $H$로 제한한 함수는 $0$에서 $1$이고 합을 곱으로 보내므로 유한 아벨군 $H$의 지표이다([[linear-characters|1차원 지표]]의 (1)). 유한 아벨군 위의 푸리에 변환의 (3)에 의해 $\widehat{\chi_H}(\lambda) = \sum_{h \in H} \overline{\lambda}(h)$이고, 아벨군의 지표의 직교 관계의 (1)을 $H$에 쓰면 이 값은 제한이 $u_H$일 때 $|H|$, 아닐 때 $0$이다. 제한이 $u_H$인 것은 모든 $h \in H$에서 $\overline{\lambda(h)} = 1$인 것, 곧 $\lambda \in H^{\perp}$인 것이다. $\chi_{a + H}(x) = \chi_H(x - a)$이므로 유한 아벨군 위의 푸리에 변환의 (4)의 (i)에 의해 일반의 $a$에서도 (ii)를 얻는다.

(i) $u_G \in H^{\perp}$이고, $\lambda, \lambda' \in H^{\perp}$이면 $\lambda\lambda'$과 $\overline{\lambda}$도 $H$ 위에서 값이 $1$이므로 $H^{\perp}$는 $\widehat{G}$의 부분군이다. $a = 0$일 때의 (ii)와 [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (1)에 의해
$$
|H^{\perp}|\,|H|^2 = \sum_{\lambda \in \widehat{G}} |\widehat{\chi_H}(\lambda)|^2 = |G|\,|H|
$$
이다. $0 \in H$이므로 $|H| \ge 1$이고, 양변을 $|H|^2$으로 나누면 $|H^{\perp}| = \frac{|G|}{|H|}$이다. $x \in H$이면 $H^{\perp}$의 정의에 의해 모든 $\lambda \in H^{\perp}$에서 $\lambda(x) = 1$이다. 거꾸로 모든 $\lambda \in H^{\perp}$에서 $\lambda(x) = 1$이라 하자. 역변환 공식(유한 아벨군 위의 푸리에 변환의 (2))과 (ii)에 의해
$$
\begin{aligned}
\chi_H(x) &= \frac{1}{|G|} \sum_{\lambda \in H^{\perp}} |H|\,\lambda(x) \\
&= \frac{|H|\,|H^{\perp}|}{|G|} = 1
\end{aligned}
$$
이므로 $x \in H$이다.

**(3)** $L \le N$이므로 $[0], \dots, [L - 1]$은 서로 다르고([[integers-modulo-n|법 N의 정수]]의 (1)), $\overline{\lambda_r([k])} = \omega_N^{-rk}$이므로
$$
\widehat{\chi_I}(\lambda_r) = \sum_{k=0}^{L-1} \omega_N^{-rk} = \sum_{k=0}^{L-1} (\omega_N^{-r})^k
$$
이다. $N \mid r$이면 $\omega_N^{-r} = 1$이므로 값은 $L$이다. $N \nmid r$이면 $\omega_N^{-r} \ne 1$이고([[roots-of-unity|1 의 거듭제곱근]]의 (1), (2)), 등비합의 공식([[complex-finite-sum|복소수의 유한 합]]의 (9))에서 첫 식이 나온다.

$\theta$가 실수이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)과 [[cosine-and-sine|코사인과 사인]]의 (1), (4), 배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3))에 의해
$$
\begin{aligned}
|1 - \exp(i\theta)|^2 &= 1 + 1 - 2\cos\theta \\
&= 4\Bigl(\sin\frac{\theta}{2}\Bigr)^2
\end{aligned}
$$
이므로 $|1 - \exp(i\theta)| = 2\bigl|\sin\frac{\theta}{2}\bigr|$이다. 정수 $m$에서 $\omega_N^{-m} = \exp(-2\pi i m/N)$이므로 $|1 - \omega_N^{-m}| = 2\bigl|\sin\frac{\pi m}{N}\bigr|$이다. $m = r$로 두면 왼쪽이 $0$이 아니므로 $\sin\frac{\pi r}{N} \ne 0$이고, 첫 식의 절댓값에 $m = rL$과 $m = r$를 넣으면 둘째 식을 얻는다. 사인의 절댓값은 $1$ 이하이므로 마지막 부등식이 성립한다.

**(4)** $\omega_2 = -1$이므로([[roots-of-unity|1 의 거듭제곱근]]의 (5)와 $\omega_2 \ne 1$) $\psi_r(x)$는 $r \cdot x = [0]$이면 $1$, $r \cdot x = [1]$이면 $-1$이다. $r \cdot 0 = [0]$이고 $r \cdot e_j = r_j$이므로, $\widehat{\chi_D}(\psi_r) = \sum_{d \in D} \overline{\psi_r(d)}$에서 $0$의 항은 $1$이고 $e_j$의 항은 $r_j = [1]$이면 $-1$, 아니면 $1$이다. $0, e_1, \dots, e_n$은 서로 다르므로 합은 $1 + (n - w(r)) - w(r)$이다.
:::

## 예시와 반례

:::example[법 6의 정수의 두 부분군]
$G = \mathbb{Z}_6$에서 $H = \{[0], [2], [4]\}$이면 $\lambda_r \in H^{\perp}$인 것은 $\omega_6^{2r} = 1$, 곧 $3 \mid r$일 때이므로 $H^{\perp} = \{\lambda_0, \lambda_3\}$이고 원소가 $\frac{6}{3} = 2$개입니다. $K = \{[0], [3]\}$이면 $K^{\perp} = \{\lambda_0, \lambda_2, \lambda_4\}$입니다. 작은 부분군일수록 그 위에서 자명한 지표가 많습니다.
:::

:::example[$H = \{0\}$과 $H = G$]
$H = \{0\}$이면 $H^{\perp} = \widehat{G}$이고 (2)의 (ii)는 (1)의 $\widehat{e_a}(\lambda) = \overline{\lambda(a)}$가 됩니다. $H = G$이면 $H^{\perp} = \{u_G\}$이고 (2)의 (ii)는 (1)의 $\widehat{\chi_G}$의 식이 됩니다. (1)은 (2)의 양 끝입니다.
:::

:::example[구간의 계수의 크기]
$\mathbb{Z}_{12}$에서 $L = 6$이면 $r$가 $12$의 배수가 아닌 짝수일 때 $\sin\frac{\pi r}{2} = 0$이므로 계수가 $0$입니다. $r$가 홀수이면 $\bigl|\sin\frac{\pi r}{2}\bigr| = 1$이므로 크기는 $\frac{1}{|\sin(\pi r/12)|}$이고, $r = 1$에서 약 $3.86$, $r = 3$에서 약 $1.41$, $r = 5$에서 약 $1.04$입니다. 제곱의 합은 $36 + 2(14.93 + 2 + 1.07) = 72 = 12 \cdot 6$으로 파스발 등식과 맞습니다.
:::

:::counterexample[부분군과 크기가 같은 집합]
원소가 $|H|$개인 집합이면 언제나 $0$이 아닌 계수가 $\frac{|G|}{|H|}$개뿐인 것은 아닙니다. $\mathbb{Z}_4$에서 $A = \{[0], [1]\}$은 부분군 $\{[0], [2]\}$와 크기가 같지만, $\widehat{\chi_A}(\lambda_r) = 1 + i^{-r}$는 $r = 0, 1, 3$의 세 지표에서 $0$이 아닙니다. 부분군에서는 두 지표뿐입니다.
:::

## 확인 질문

:::check[(3)에서 $L = N$이면 식은 무엇이 되나요?]
$N \nmid r$이면 $\omega_N^{-rN} = 1$이므로 분자가 $0$이고 $\widehat{\chi_I}(\lambda_r) = 0$입니다. $I = \mathbb{Z}_N$이므로 (1)의 둘째 문장과 맞습니다.
:::

:::check[(4)에서 $n = 3$이면 계수가 $0$인 지표는 몇 개일까요?]
$4 - 2w(r) = 0$, 곧 $w(r) = 2$인 $r$이므로 $3$개입니다. 제곱의 합을 확인하면 $w = 0, 1, 2, 3$에서 $16 + 3 \cdot 4 + 0 + 4 = 32$이고, 파스발 등식의 $|G|\,|D| = 8 \cdot 4 = 32$와 같습니다.
:::
