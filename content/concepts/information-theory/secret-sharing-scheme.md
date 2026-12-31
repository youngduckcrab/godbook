---
title: 문턱 비밀 나누기
title_en: Threshold Secret Sharing Scheme
aliases: [비밀 나누기, 비밀 분산, 문턱 체계, 조각, secret sharing, threshold scheme, share]
kind: definition
field: information-theory
msc: ["94A62", "94A60"]
level: undergrad
summary: 비밀 하나를 n 개의 조각으로 나누어, 어느 t 개를 모으면 비밀이 되살아나고 t − 1 개 이하로는 비밀에 관해 아무것도 알 수 없게 하는 방법을 정의한다. 모두 모여야 하는 방법을 군의 곱으로 만들고, 조각마다 가질 수 있는 값이 비밀의 수 이상이어야 한다는 것을 증명한다.
requires: [symmetric-encryption-scheme, perfect-secrecy, one-time-pad, group, group-basic-properties, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, conditional-probability, injective-surjective-bijective, number-of-elements-is-unique, finite-set]
sources:
  - ref: veitch-stinson-non-malleable-secret-sharing
    loc: "Definition 1.1, p. 2"
    checked: original
    note: "출처는 1 < k ≤ n 인 (k, n)-문턱 체계를 말로 정의한다. 이 항목은 문턱을 t 로 쓰고 t = 1 도 허용하며, 비밀에 관해 아무것도 알 수 없다는 조건을 조각의 분포가 비밀에 관계없다는 것으로 적는다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_17_SFE.md:234–247, #secretsharinglem"
    checked: original
    note: "출처는 단어를 글자마다 더해 모두 모여야 되살아나게 나누는 방법을 적고, 하나를 뺀 나머지 조각의 분포에 관한 보조정리의 증명을 연습으로 남긴다. (2)는 이것을 아무 유한군으로 옮겨 증명한 것이다. 반례 '글자를 잘라 나누기'는 열쇠의 글자를 반씩 나누어 주면 안전을 해칠 수 있다는 출처의 말과 겹친다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이다. $t$와 $n$은 $1 \le t \le n$인 정수이고, 묶음이란 $\{1, \dots, n\}$의 부분집합이다.

**문턱 비밀 나누기.** 다음으로 이루어진 것을 **$(t, n)$-문턱 비밀 나누기 체계**(threshold secret sharing scheme)라 한다.

- 공집합이 아닌 유한집합 $\mathcal{Z}$, $\Omega$, $\mathcal{Y}_1, \dots, \mathcal{Y}_n$과 $\Omega$의 무작위 원소 $W$. $\mathcal{Z}$의 원소를 **비밀**, $\mathcal{Y}_i$의 원소를 $i$번째 **조각**(share)이라 한다.
- $1 \le i \le n$마다 함수 $\sigma_i : \mathcal{Z} \times \Omega \to \mathcal{Y}_i$. 묶음 $I$에 대하여 $\sigma_i(z, \omega)$를 $i \in I$에 걸쳐 모은 열을 $\sigma_I(z, \omega)$로 쓴다.

그리고 다음 두 조건을 만족한다.

- (되살리기) 원소가 $t$개인 모든 묶음 $I$에 대하여, 모든 $z \in \mathcal{Z}$, $\omega \in \Omega$에서 $\operatorname{Rec}_I(\sigma_I(z, \omega)) = z$인 함수 $\operatorname{Rec}_I$가 있다.
- (감추기) 원소가 $t - 1$개 이하인 모든 묶음 $J$에 대하여, $\sigma_J(z, W)$의 분포는 $z \in \mathcal{Z}$에 관계없다.

다음이 성립한다.

1. (확인할 묶음) 감추기 조건은 원소가 꼭 $t - 1$개인 묶음에서만 확인하면 된다. 되살리기 조건이 성립하면 원소가 $t$개 이상인 묶음 $I$에서도 $\sigma_I(z, \omega)$가 $z$를 정한다.
2. (모두 모여야 하는 나누기) $\Gamma$가 유한 [[group|군]]이고 $n \ge 2$라 하자. $W = (A_1, \dots, A_{n-1})$이 $\Gamma^{n-1}$에서 균등할 때 비밀 $z \in \Gamma$를
   $$
   \begin{aligned}
   &A_1,\ \dots,\ A_{n-1}, \\
   &A_n = (A_1 A_2 \cdots A_{n-1})^{-1} z
   \end{aligned}
   $$
   의 $n$조각으로 나누면 $(n, n)$-문턱 비밀 나누기 체계이다. $\operatorname{Rec}$는 조각을 차례로 곱하는 것이고, 어느 $n - 1$개의 조각도 $\Gamma^{n-1}$에서 균등하다.
3. (조각의 크기) $(t, n)$-문턱 비밀 나누기 체계에서 모든 $i$에 대하여 $|\mathcal{Y}_i| \ge |\mathcal{Z}|$이다.
4. (조각을 본 뒤의 비밀) $Z$가 $W$와 독립인 $\mathcal{Z}$의 무작위 원소이고 $J$가 원소가 $t - 1$개 이하인 묶음이면 $Z$와 $\sigma_J(Z, W)$는 독립이다. 따라서 $P(\sigma_J(Z, W) = v) > 0$이면 모든 $z$에서 $P(Z = z \mid \sigma_J(Z, W) = v) = P(Z = z)$이다.
:::

:::english
Let $t$ and $n$ be integers with $1 \le t \le n$; a group of indices means a subset of $\{1, \dots, n\}$.

**Threshold secret sharing.** A **$(t, n)$-threshold secret sharing scheme** consists of the following.

- Nonempty finite sets $\mathcal{Z}$, $\Omega$, $\mathcal{Y}_1, \dots, \mathcal{Y}_n$ and a random element $W$ of $\Omega$. Elements of $\mathcal{Z}$ are **secrets** and elements of $\mathcal{Y}_i$ are $i$th **shares**.
- For $1 \le i \le n$ a function $\sigma_i : \mathcal{Z} \times \Omega \to \mathcal{Y}_i$. For a subset $I$ write $\sigma_I(z, \omega)$ for the family of the $\sigma_i(z, \omega)$ with $i \in I$.

It satisfies two conditions.

- (Recovery) For every $I$ with $t$ elements there is a function $\operatorname{Rec}_I$ with $\operatorname{Rec}_I(\sigma_I(z, \omega)) = z$ for all $z \in \mathcal{Z}$, $\omega \in \Omega$.
- (Privacy) For every $J$ with at most $t - 1$ elements, the distribution of $\sigma_J(z, W)$ does not depend on $z \in \mathcal{Z}$.

The following hold.

1. (Which subsets to check) Privacy need only be checked for subsets with exactly $t - 1$ elements. If recovery holds, then $\sigma_I(z, \omega)$ determines $z$ also for subsets $I$ with more than $t$ elements.
2. (All shares needed) Let $\Gamma$ be a finite group and $n \ge 2$. If $W = (A_1, \dots, A_{n-1})$ is uniform on $\Gamma^{n-1}$ and a secret $z \in \Gamma$ is divided into the $n$ shares $A_1, \dots, A_{n-1}$ and $A_n = (A_1 A_2 \cdots A_{n-1})^{-1} z$, we obtain an $(n, n)$-threshold secret sharing scheme. Recovery multiplies the shares in order, and any $n - 1$ of the shares are uniform on $\Gamma^{n-1}$.
3. (Size of shares) In a $(t, n)$-threshold secret sharing scheme $|\mathcal{Y}_i| \ge |\mathcal{Z}|$ for every $i$.
4. (The secret after seeing shares) If $Z$ is a random element of $\mathcal{Z}$ independent of $W$ and $J$ has at most $t - 1$ elements, then $Z$ and $\sigma_J(Z, W)$ are independent. Hence $P(Z = z \mid \sigma_J(Z, W) = v) = P(Z = z)$ for all $z$ whenever $P(\sigma_J(Z, W) = v) > 0$.
:::

## 직관

금고의 번호를 다섯 사람에게 맡기려고 합니다. 한 사람에게만 맡기면 그 사람이 사라졌을 때 금고를 열 수 없고, 모두에게 알려 주면 한 사람만 나쁜 마음을 먹어도 금고가 열립니다. 다섯 가운데 셋이 모이면 번호를 알 수 있고 둘로는 알 수 없게 하면 두 걱정이 함께 줄어듭니다. 이것이 $(3, 5)$-문턱입니다.

"알 수 없다"는 말은 [[perfect-secrecy|완전 비밀성]]과 같은 뜻입니다. 두 사람이 조각을 맞대어도 비밀에 관한 생각이 전혀 바뀌지 않아야 합니다. 여섯 자리 번호를 두 자리씩 잘라 셋이 나누어 가지는 것은 이 뜻의 나누기가 아닙니다. 두 사람이 모이면 후보가 $100$개로 줄어들기 때문입니다.

(3)은 조각을 비밀보다 작게 만들 수 없다고 말합니다. $t - 1$명이 이미 모여 있다고 생각해 봅시다. 이들에게는 모든 비밀이 똑같이 가능합니다. 그런데 한 사람이 더 와서 조각을 보여 주는 순간 비밀이 정해집니다. 그러므로 그 한 조각이 비밀의 수만큼 서로 다른 값을 가질 수 있어야 합니다.

## 성질의 증명

:::proof
**(1)** 원소가 $t - 1$개 이하인 묶음 $J$는 원소가 꼭 $t - 1$개인 묶음 $J'$에 들어 있고($t - 1 \le n$), $\sigma_J(z, W)$는 $\sigma_{J'}(z, W)$에서 $J$의 자리만 남긴 것이므로 그 분포도 $z$에 관계없다. 원소가 $t$개 이상인 $I$는 원소가 $t$개인 $I'$을 포함하고, $\sigma_{I'}(z, \omega)$가 $z$를 정한다.

**(2)** $A_1 \cdots A_{n-1}A_n = z$이므로 곱이 비밀을 되살린다. $j \in \{1, \dots, n\}$를 뺀 $n - 1$개의 조각을 보자. $a_i \in \Gamma$($i \ne j$)와 $z$를 정하면 $a_1 a_2 \cdots a_n = z$인 $a_j$는 정확히 하나이다. $g$를 $j$보다 앞의 $a_i$의 곱, $h$를 뒤의 $a_i$의 곱이라 하면 $a_j = g^{-1}zh^{-1}$이기 때문이다. 따라서 $i \ne j$인 조각이 모두 $a_i$인 $(A_1, \dots, A_{n-1})$의 값은 $|\Gamma|^{n-1}$개 가운데 꼭 하나이고 그 확률은 $|\Gamma|^{-(n-1)}$이다. 곧 $n - 1$개의 조각은 균등하고 그 분포는 $z$에 관계없다. (1)에 의해 감추기 조건이 성립한다.

**(3)** $i$를 원소로 갖는 원소 $t$개의 묶음 $I$를 잡고 $J = I - \{i\}$라 하자. 비밀 $z_0$을 하나 정하고 $P(\sigma_J(z_0, W) = v) > 0$인 $v$를 하나 잡는다. $J$의 원소는 $t - 1$개이므로 감추기 조건에 의해 모든 $z \in \mathcal{Z}$에서 $P(\sigma_J(z, W) = v) > 0$이다. 따라서 $\sigma_J(z, \omega_z) = v$인 $\omega_z \in \Omega$가 있다. $\Omega$는 유한집합이므로 원소를 한 줄로 늘어놓고 그런 것 가운데 첫째를 $\omega_z$로 정하면 된다. $y_z = \sigma_i(z, \omega_z)$라 하자. $\sigma_I(z, \omega_z)$는 $v$와 $y_z$로 정해지고 $z = \operatorname{Rec}_I(\sigma_I(z, \omega_z))$이므로, $y_z = y_{z'}$이면 $z = z'$이다. 곧 $z$를 $y_z$로 보내는 함수 $\mathcal{Z} \to \mathcal{Y}_i$는 단사이다.

**(4)** [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)의 (ii)를 $Z$를 고정해 쓰면 독립이고, 독립의 식을 $P(\sigma_J(Z, W) = v)$로 나눈다.
:::

## 예시와 반례

:::example[세 사람이 모두 모여야 하는 네 글자]
$\Gamma = \{0, 1\}^4$이고 비밀이 $1011$이라 합시다. $A_1 = 0110$, $A_2 = 1100$이 뽑혔으면 $A_3 = 0110 \oplus 1100 \oplus 1011 = 0001$입니다. 첫째와 셋째 사람이 모이면 $0110 \oplus 0001 = 0111$을 알지만, $A_2$가 $16$개의 값을 고르게 가지므로 비밀에 관해 배운 것이 없습니다.
:::

:::example[문턱이 $1$인 경우]
$t = 1$이면 조각 하나로 비밀이 되살아나야 합니다. 모든 사람에게 비밀을 그대로 주면 됩니다. 감추기 조건은 빈 묶음에 관한 것뿐이고, 조각이 없으면 분포가 비밀에 관계없으므로 언제나 성립합니다.
:::

:::counterexample[글자를 잘라 나누기]
비밀 $z = z_1z_2 \in \{0, 1\}^2$를 두 조각 $z_1$, $z_2$로 나누면 두 조각이 모여야 비밀 전체를 알지만 $(2, 2)$-문턱 비밀 나누기 체계가 아닙니다. 첫째 조각이 $1$일 확률은 비밀이 $10$이면 $1$이고 $00$이면 $0$입니다. 조각의 집합이 원소 $2$개로 비밀의 수 $4$보다 작으므로 (3)에도 어긋납니다.
:::

## 확인 질문

:::check[$(2, 3)$-문턱 체계를 (2)의 $(2, 2)$-문턱 나누기를 세 번 써서 만들 수 있나요?]
만들 수 있습니다. 세 사람의 쌍 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$마다 새 난수로 비밀을 둘로 나누어 그 두 사람에게 줍니다. 두 사람이 모이면 자기들 쌍의 두 조각으로 비밀을 얻습니다. 한 사람은 서로 다른 두 쌍에서 조각을 하나씩 가지며, 둘은 독립이고 각각 균등하므로 분포가 비밀에 관계없습니다. 조각의 크기는 비밀의 두 배가 됩니다.
:::

:::check[(4)에서 비밀 $Z$의 분포가 고르지 않으면 조각을 가진 $t - 1$명은 비밀을 전혀 모르는 것인가요?]
조각에서 배운 것이 없을 뿐입니다. 이를테면 $P(Z = z_0) = \tfrac{9}{10}$이면 조각을 보기 전에도 뒤에도 $z_0$일 확률은 $\tfrac{9}{10}$입니다.
:::
