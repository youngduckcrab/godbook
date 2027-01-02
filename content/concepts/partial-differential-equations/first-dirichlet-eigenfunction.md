---
title: 첫째 고유함수의 부호
title_en: Sign of the First Dirichlet Eigenfunction
aliases: [첫째 고윳값은 단순하다, 바닥상태의 양성, 영역의 강한 단조성, first eigenfunction, ground state, simplicity of the first eigenvalue, strict domain monotonicity]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "35B50"]
level: undergrad
summary: "연결인 유계 열린집합에서 첫째 디리클레 고윳값의 고유공간은 일차원이고 그 고유함수는 어디에서도 0 이 아니다. 다른 고윳값의 고유함수는 모두 부호가 바뀐다. 연결인 영역을 폐포 밖의 점이 남게 줄이면 첫째 고윳값은 반드시 커진다. 연결이 아니면 첫째 고유공간이 이차원일 수 있다."
requires: [open-set-in-metric-space, connected-space, dirichlet-eigenvalues-of-a-bounded-open-set, smoothness-of-eigenfunctions, interior-and-closure, weighted-means-of-superharmonic-functions, lipschitz-functions-of-l2-elements, positive-part-in-h1, min-max-and-domain-monotonicity, zero-extension-and-zero-on-a-ball, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 10, Theorem 10.2 (p.59), Theorem 10.3 뒤의 설명 (p.60), Theorem 10.4 의 증명 (p.61), Chapter 13, 첫째 고유함수가 양수라는 문단 (p.77)"
    checked: original
    note: "10장은 영역이 커지면 디리클레 고윳값이 커지지 않는다는 것을 증명하고, 디리클레 문제에 경계면을 더 넣으면 고윳값이 커진다고 설명하며, 첫째 디리클레 고유함수를 0 이상으로 잡을 수 있다는 것을 다른 책을 인용하여 쓴다. 13장은 한 변수의 혼합 경계조건에서 첫째 고유함수가 양수이고 양수인 고유함수가 그것뿐이라는 것을 다른 책을 인용하여 적는다. 이 항목의 (1)–(4)는 여러 변수의 디리클레 조건에서 절댓값과 강한 최소 원리로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고, (1)–(3)에서는 [[connected-space|연결]]이다. 디리클레 고윳값 $\lambda_k(\Omega)$와 $E_\lambda(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]], 고유함수는 [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (2)의 (ii)의 것이다. 곧 $\lambda$의 고유함수는 $J_\Omega U$가 $E_\lambda(\Omega)$의 $0$이 아닌 원소인 매끄러운 함수 $U : \Omega \to \mathbb{R}$이다.

1. (첫째 고유함수) $\lambda_1(\Omega)$의 고유함수 $U$는 $\Omega$의 모든 점에서 양수이거나 $\Omega$의 모든 점에서 음수이다. $\dim E_{\lambda_1(\Omega)}(\Omega) = 1$이고, 따라서 $\lambda_1(\Omega) < \lambda_2(\Omega)$이다.
2. (나머지 고유함수) $\lambda \ne \lambda_1(\Omega)$인 디리클레 고윳값 $\lambda$의 고유함수는 $\Omega$에서 양수인 값과 음수인 값을 모두 갖는다.
3. (부호로 알아보기) $\lambda$의 고유함수 $U$가 $\Omega$의 모든 점에서 $0$ 이상이면 $\lambda = \lambda_1(\Omega)$이다.
4. (강한 단조성) $\Omega'$이 유계이고 연결인 열린집합이며 $\Omega \subseteq \Omega'$이라 하자. $\Omega$는 연결이 아니어도 된다. $\Omega'$에 $\Omega$의 [[interior-and-closure|폐포]]에 들지 않는 점이 있으면 $\lambda_1(\Omega') < \lambda_1(\Omega)$이다.
5. (연결이 아니면) $\Omega_1$이 공집합이 아닌 유계 열린집합이고 $b \in \mathbb{R}^n$이며 $\Omega_2 = \{x + b : x \in \Omega_1\}$이 $\Omega_1$과 서로소이면, $\Omega_1 \cup \Omega_2$의 첫째 디리클레 고윳값의 고유공간은 $2$차원 이상이고, $\Omega_1$에서 양수, $\Omega_2$에서 음수인 점을 갖는 고유함수가 있다.
:::

:::english
Let $\Omega$ be a non-empty bounded open subset of $\mathbb{R}^n$, connected in (1)–(3). An eigenfunction for $\lambda$ is a smooth function $U : \Omega \to \mathbb{R}$ such that $J_\Omega U$ is a non-zero element of $E_\lambda(\Omega)$.

1. (The first eigenfunction) An eigenfunction $U$ for $\lambda_1(\Omega)$ is positive at every point of $\Omega$ or negative at every point of $\Omega$. We have $\dim E_{\lambda_1(\Omega)}(\Omega) = 1$, hence $\lambda_1(\Omega) < \lambda_2(\Omega)$.
2. (The other eigenfunctions) An eigenfunction for a Dirichlet eigenvalue $\lambda \ne \lambda_1(\Omega)$ takes both positive and negative values on $\Omega$.
3. (Recognition by sign) If an eigenfunction $U$ for $\lambda$ is at least $0$ at every point of $\Omega$, then $\lambda = \lambda_1(\Omega)$.
4. (Strict monotonicity) Let $\Omega'$ be a bounded connected open set with $\Omega \subseteq \Omega'$; here $\Omega$ need not be connected. If $\Omega'$ contains a point outside the closure of $\Omega$, then $\lambda_1(\Omega') < \lambda_1(\Omega)$.
5. (Without connectedness) If $\Omega_1$ is a non-empty bounded open set, $b \in \mathbb{R}^n$ and $\Omega_2 = \{x + b : x \in \Omega_1\}$ is disjoint from $\Omega_1$, then the eigenspace of the first Dirichlet eigenvalue of $\Omega_1 \cup \Omega_2$ has dimension at least $2$, and there is an eigenfunction for it that is positive at some point of $\Omega_1$ and negative at some point of $\Omega_2$.
:::

## 직관

북을 가장 낮은 소리로 울리면 막 전체가 한꺼번에 올라갔다가 한꺼번에 내려갑니다. 더 높은 소리에서는 막의 한쪽이 올라갈 때 다른 쪽이 내려가고, 그 사이에 움직이지 않는 곳이 있습니다. (1)과 (2)가 이 그림입니다.

가장 낮은 소리의 모양에서 음수인 부분을 위로 접어 올려 보십시오. 접어도 높이의 제곱은 그대로이고 기울기의 제곱은 늘지 않으므로 접은 것도 에너지의 비가 가장 작은 모양입니다. 그러면 접은 것도 고유함수이고 매끄러워야 합니다. 접힌 자리에서는 값이 $0$이고 둘레에서는 $0$ 이상인데, 연결인 영역에서 $0$ 이상이고 $-\operatorname{lap}$을 취한 것도 $0$ 이상인 함수는, 늘 $0$인 것이 아니면 안쪽에서 바닥에 닿을 수 없습니다. 그러므로 접을 곳이 처음부터 없었습니다.

(4)는 이 사실의 쓰임입니다. 작은 영역의 첫째 모양을 큰 영역에서 바깥을 $0$으로 채워 쓰면 후보 하나가 되지만, 바닥에 닿아 있으므로 큰 영역의 가장 좋은 모양은 아닙니다.

## 증명

:::idea
$|u|$도 최솟값을 내므로 고유벡터이고, 그것을 주는 함수에 [[weighted-means-of-superharmonic-functions|무게를 준 평균과 강한 최소 원리]]의 (3)을 씁니다. 나머지는 직교하는 두 고유함수가 모두 양수일 수 없다는 것에서 나옵니다.
:::

:::hint
일차독립인 두 고유함수가 있으면 한 점에서 $0$이 되는 일차결합을 만들 수 있습니다.
:::

:::proof
$\lambda_1 = \lambda_1(\Omega)$로 쓴다.

**1의 증명.** $U$가 $\lambda_1$의 고유함수이고 $u = J_\Omega U$라 하자. [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (3)과 [[positive-part-in-h1|양의 부분과 절댓값]]의 (1)에 의해 $|u| \in \mathbf{H}^1_0(\Omega)$이고 $\lVert\,|u|\,\rVert = \lVert u \rVert$, $\lVert \mathsf{D}|u| \rVert \le \lVert \mathsf{D}u \rVert$이다. 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)에 의해 $|u|$의 비도 최솟값 $\lambda_1$이고 $|u| \in E_{\lambda_1}(\Omega)$이다. 고유함수의 매끄러움에 의해 $|u|$는 매끄러운 함수 $V$가 주는 원소이고 $-\operatorname{lap}V = \lambda_1V$이다. $|u| = J_\Omega|U|$이고 $|U|$와 $V$는 연속이므로 $V = |U|$이다. 그러므로 $V \ge 0$이고 $\operatorname{lap}V = -\lambda_1V \le 0$이며, $\Omega$는 연결이므로 무게를 준 평균과 강한 최소 원리의 (3)에 의해 $V$는 모든 점에서 $0$이거나 모든 점에서 양수이다. $u \ne 0$이므로 뒤의 경우이다. 곧 $U$는 $0$인 점이 없고, $\Omega$가 연결이고 $U$가 연속이므로 부호가 바뀌지 않는다.

$U_1$, $U_2$가 $\lambda_1$의 고유함수라 하고 $x_0 \in \Omega$를 하나 잡는다. $U = U_2(x_0)U_1 - U_1(x_0)U_2$는 $x_0$에서 $0$이고 $J_\Omega U \in E_{\lambda_1}(\Omega)$이므로 앞의 결과에 의해 고유함수일 수 없다. 곧 $U = 0$이고, $U_1(x_0) \ne 0$이므로 $U_2$는 $U_1$의 실수배이다. 따라서 $\dim E_{\lambda_1}(\Omega) = 1$이다.

**2와 3의 증명.** $U_1$을 $\lambda_1$의 모든 점에서 양수인 고유함수라 하고 $U$를 $\lambda$의 고유함수라 하자. $\lambda \ne \lambda_1$이면 $\lambda_1\langle J_\Omega U, J_\Omega U_1 \rangle = \langle \mathsf{D}J_\Omega U, \mathsf{D}J_\Omega U_1 \rangle = \lambda\langle J_\Omega U, J_\Omega U_1 \rangle$이므로 $\int_\Omega UU_1 = 0$이다. $U \ge 0$이면 $UU_1$은 $0$ 이상인 연속함수이고 적분이 $0$이므로 $0$이고, $U_1$이 양수이므로 $U = 0$이 되어 고유함수라는 것에 어긋난다. $-U \ge 0$이어도 같다. 이것이 (2)이고, (3)은 (2)에서 나온다.

**4의 증명.** [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)에 의해 $\lambda_1(\Omega') \le \lambda_1(\Omega)$이다. 둘이 같다고 하자. $e \ne 0$이 $E_{\lambda_1(\Omega)}(\Omega)$의 원소이면 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $w = \operatorname{ext}_{\Omega'}e \in \mathbf{H}^1_0(\Omega')$이고 $\lVert \mathsf{D}w \rVert^2/\lVert w \rVert^2 = \lambda_1(\Omega) = \lambda_1(\Omega')$이므로 $w$는 $\lambda_1(\Omega')$의 고유벡터이다. (1)에 의해 $w$는 $\Omega'$의 어디에서도 $0$이 아닌 연속함수 $U$가 준다. 그런데 $\Omega'$에서 $\Omega$의 폐포를 뺀 집합 $V$는 공집합이 아닌 열린집합이고 $\operatorname{res}_Vw = 0$이므로 $V$에서 $U = 0$이다. 모순이다.

**5의 증명.** 평행이동은 고윳값을 바꾸지 않으므로(유계 열린집합의 디리클레 고윳값의 (2)) $\lambda_1(\Omega_1) = \lambda_1(\Omega_2)$이고, 그 (8)에 의해 이 수가 $\Omega_1 \cup \Omega_2$의 첫째 고윳값이며 고유공간의 차원은 $2$ 이상이다. $e$가 $\Omega_1$의 첫째 고유벡터이고 $e'$이 그것을 평행이동한 것이면 $\operatorname{ext}e - \operatorname{ext}e'$도 고유벡터이다. $e$를 주는 함수가 양수인 값을 갖도록 부호를 잡으면 된다.
:::

## 예시와 반례

:::example[정사각형]
$Q = (0, 1) \times (0, 1)$에서 첫째 고유함수는 $\sin(\pi x_1)\sin(\pi x_2)$의 실수배이고 $Q$에서 $0$이 되지 않습니다. 둘째 고윳값 $5\pi^2$의 고유함수 $\sin(2\pi x_1)\sin(\pi x_2)$는 $x_1 = \frac12$에서 $0$이고 그 양쪽에서 부호가 다릅니다.
:::

:::counterexample[한 점만 빼면 강하게 커지지 않는다]
$\Omega' = B(0, 1) \subseteq \mathbb{R}^2$이고 $\Omega = \Omega' - \{0\}$이라 합시다. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $\mathbf{H}^1_0(\Omega)$를 $0$으로 늘인 것은 $\mathbf{H}^1_0(\Omega')$ 전체이므로 $\lambda_1(\Omega) = \lambda_1(\Omega')$입니다. $\Omega \ne \Omega'$이라는 것만으로는 (4)의 결론이 나오지 않습니다. 이 $\Omega$의 폐포는 $\Omega'$을 모두 포함합니다.
:::

:::counterexample[크기가 다른 두 원판]
$\Omega = B(0, 2) \cup B((4, 0), 1)$이라 합시다. 첫째 고윳값은 큰 원판의 것이고, 작은 원판의 첫째 고윳값은 그 네 배입니다. 따라서 $\Omega$의 첫째 고유함수는 작은 원판에서 모두 $0$입니다. 고유공간은 일차원이지만 어디에서도 $0$이 아니라는 결론은 성립하지 않습니다. (1)에서 연결이라는 가정이 필요한 까닭입니다.
:::

## 확인 질문

:::check[정사각형에서 사인 m, n 번의 곱이 첫째 고유함수가 아니라는 것을 고윳값을 셈하지 않고 알 수 있는가?]
$m \ge 2$이거나 $n \ge 2$이면 $\sin(m\pi x_1)\sin(n\pi x_2)$는 정사각형 안에서 부호가 바뀝니다. 정사각형은 연결이므로 (1)에 의해 첫째 고윳값의 고유함수가 아닙니다.
:::

:::check[연결인 영역을 둘로 나누는 벽을 세우면 첫째 고윳값은 어떻게 되는가?]
정사각형 $(0, 1) \times (0, 1)$에서 $x_1 = \frac12$인 점을 모두 빼면 직사각형 두 개가 되고 첫째 고윳값은 $2\pi^2$에서 $5\pi^2$으로 커집니다. 이때 폐포 밖에 남는 점이 없어서 (4)의 가정은 성립하지 않습니다. (4)의 가정은 커지기 위한 충분조건입니다.
:::
